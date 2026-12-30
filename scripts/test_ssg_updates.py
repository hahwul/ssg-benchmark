"""Offline tests for pin synchronization and the release compatibility gate."""
from contextlib import redirect_stderr, redirect_stdout
from io import StringIO
import csv
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import check_ssg_update as gate
import ssg_updates as updates


class PinsTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        for package in updates.RELEASES:
            for name, _ in updates.pin_lines(package):
                (self.root / name).parent.mkdir(exist_ok=True, parents=True)
                shutil.copyfile(updates.ROOT / name, self.root / name)
        root = patch.object(updates, 'ROOT', self.root)
        root.start()
        self.addCleanup(root.stop)

    def test_all_pins(self):
        for package in updates.RELEASES:
            with self.subTest(package=package):
                updates.pins(package, '100.12.3')
                self.assertEqual(updates.pins(package), '100.12.3')
        self.assertIn('HWARO_VERSION=v100.12.3', (self.root / 'docker/versions.env').read_text())
        for site in updates.SITES:
            site = self.root / site
            self.assertIn('gem "jekyll", "100.12.3"', (site / 'jekyll/Gemfile').read_text())
            self.assertEqual(json.loads((site / 'hexo/package.json').read_text())['dependencies']['hexo'],
                             '100.12.3')

    def test_refuse_unstable_or_older(self):
        pin = updates.pins('hwaro')
        for target in ['0.0.0', pin, '20.0.0-beta', '2.0.0+build', 'main', '3.0.0\nextra']:
            with self.assertRaises(ValueError):
                updates.pins('hwaro', target)
        self.assertEqual(updates.pins('hwaro'), pin)
        self.assertGreater(updates.version('1.10.0'), updates.version('1.9.8'))

    def test_inconsistent_overlay_does_not_partially_edit(self):
        before = (self.root / 'docker/versions.env').read_bytes()
        (self.root / 'scenarios/heavy/jekyll/Gemfile').write_text('gem "jekyll", "0.0.0"')
        with self.assertRaises(ValueError):
            updates.pins('jekyll', '10.0.0')
        self.assertEqual(before, (self.root / 'docker/versions.env').read_bytes())

    def test_registry_failure_is_isolated(self):
        def latest(package):
            if package == 'hugo':
                raise OSError('offline')
            return '100.0.0' if package == 'hwaro' else updates.pins(package)

        out = self.root / 'output'
        with patch.object(updates, 'latest', latest), patch.dict('os.environ', GITHUB_OUTPUT=str(out)), \
                redirect_stderr(StringIO()), redirect_stdout(StringIO()):
            self.assertEqual(updates.plan(), ['hugo'])
        fields = dict(line.split('=', 1) for line in out.read_text().splitlines())
        self.assertEqual([r['package'] for r in json.loads(fields['updates'])], ['hwaro'])


class ValidationTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        # Real archived data includes pagination warnings on 10-page sites.
        archive = updates.ROOT / 'results/20261227_001143'
        for name in ['versions.json', 'parity.json']:
            shutil.copy(archive / name, self.folder)
        for report in archive.glob('verify_hwaro_*.json'):
            shutil.copy(report, self.folder)
        with (archive / 'results.csv').open() as stream:
            self.rows = [r for r in csv.DictReader(stream) if r['ssg'] == 'hwaro' and r['iteration'] == '1']
        self.before = self.inspect()

    def inspect(self):
        with (self.folder / 'results.csv').open('w') as stream:
            writer = csv.DictWriter(stream, fieldnames=self.rows[0])
            writer.writeheader()
            writer.writerows(self.rows)
        return gate.inspect_run(self.folder, 'hwaro', '1.0.0')

    def test_existing_warning_and_fixes_are_allowed(self):
        gate.compare(self.before, self.inspect())
        after = self.inspect()
        after['blog', 10][2].clear()
        gate.compare(self.before, after)

    def test_incomplete_or_failed_matrix(self):
        for status in ['oom', 'failed', 'undercount']:
            self.rows[0]['status'] = status
            with self.assertRaises(ValueError):
                self.inspect()
        self.rows.pop(0)
        with self.assertRaisesRegex(ValueError, 'Missing builds'):
            self.inspect()

    def test_mismatch_and_missing_report(self):
        with self.assertRaisesRegex(ValueError, 'reported'):
            gate.inspect_run(self.folder, 'hwaro', '1.3.0')
        (self.folder / 'verify_hwaro_minimal_100.json').unlink()
        with self.assertRaises(FileNotFoundError):
            self.inspect()

    def test_new_failure_or_output_drift(self):
        after = self.inspect()
        after['heavy', 1000][2].add('feed')
        with self.assertRaisesRegex(ValueError, 'feed'):
            gate.compare(self.before, after)
        self.rows[0]['output_files'] = '10000'
        with self.assertRaisesRegex(ValueError, 'HTML count'):
            gate.compare(self.before, self.inspect())


if __name__ == '__main__':
    unittest.main()
