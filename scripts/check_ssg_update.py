#!/usr/bin/env python3
"""Run paired compatibility builds. Never add these samples to the dashboard."""
import argparse
import csv
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

from ssg_updates import RELEASES, pins

SCENARIOS = ('minimal', 'blog', 'heavy')
SIZES = (10, 100, 1000)
CELLS = {(scenario, size) for scenario in SCENARIOS for size in SIZES}
BASIC = {'post_pages', 'sample_post', 'post_not_empty', 'index_page'}
BLOG = BASIC | {'tag_pages', 'feed', 'pagination', 'syntax_highlighting'}
REQUIRED = {
    'minimal': BASIC,
    'blog': BLOG,
    'heavy': BLOG | {'sidebar', 'breadcrumbs', 'post_nav', 'sidebar_populated'},
}


def read_report(path, tool, scenario, size):
    report = json.loads(path.read_text())
    if (report['ssg'], report['scenario'], report['pages']) != (tool, scenario, size):
        raise ValueError(f'Unexpected verification target in {path}')
    checks = report['checks']
    names = {item['name'] for item in checks}
    if not REQUIRED[scenario] <= names or len(checks) != len(names):
        raise ValueError(f'Incomplete or duplicate feature checks in {path}')
    failed = {item['name'] for item in checks if item['ok'] is not True}
    if failed != set(report['failed']) or report['ok'] is not (not failed) or failed & BASIC:
        raise ValueError(f'Invalid report or failed basic checks in {path}: {failed}')
    return names, failed


def inspect_run(folder, tool, expected, runtime=None):
    # The general benchmark tolerates skipped tools. An update cannot.
    versions = json.loads((folder / 'versions.json').read_text())
    measured = versions['measured'][tool]['version']
    match = re.search(r'\b[vV]?(\d+\.\d+\.\d+)\b', measured)
    if not match or match[1] != expected:
        raise ValueError(f'{tool} reported {measured!r}, expected {expected}')
    if json.loads((folder / 'parity.json').read_text())['ok'] is not True:
        raise ValueError(f'Output parity failed in {folder}')
    cells = {}
    with (folder / 'results.csv').open() as stream:
        for row in csv.DictReader(stream):
            sc, size = row['scenario'], int(row['page_count'])
            cell = sc, size
            if cell not in CELLS or cell in cells or row['ssg'] != tool or row['iteration'] != '1':
                raise ValueError(f'Unexpected or duplicate result: {row}')
            count = int(row['output_files'])
            if (row['status'] != 'success' or int(row['build_time_ms']) <= 0
                    or int(row['post_files']) < size or count < size):
                raise ValueError(f'Failed or incomplete build: {row}')
            label = f'{tool}_{sc}_{size}'
            if runtime and (folder / f'{label}_runtime.txt').read_text().strip() != runtime:
                raise ValueError(f'{label}: expected Hexo runtime {runtime}')
            names, failed = read_report(folder / f'verify_{label}.json', tool, sc, size)
            cells[cell] = count, names, failed
    if CELLS != cells.keys():
        raise ValueError(f'Missing builds: {CELLS - cells.keys()}')
    return cells


def compare(before, after):
    problems = []
    for cell in sorted(CELLS):
        old_count, old_checks, old_failed = before[cell]
        count, checks, failed = after[cell]
        # Use the same absolute and relative slack as the benchmark parity guard.
        if max(count, old_count) > min(count, old_count) * 11 // 10 + 5:
            problems.append(f'{cell}: HTML count changed from {old_count} to {count}')
        if old_checks - checks or failed - old_failed:
            problems.append(f'{cell}: missing checks {old_checks - checks}, new failures {failed - old_failed}')
        if old_failed & failed:
            print(f'{cell}: existing warnings {sorted(old_failed & failed)}')
    if problems:
        raise ValueError('\n'.join(problems))


def build(tool, destination):
    env = dict(os.environ, PREFLIGHT_RESULTS_DIR=str(destination), SSGS=tool,
               SCENARIOS=' '.join(SCENARIOS), PAGE_COUNTS=' '.join(map(str, SIZES)),
               ITERATIONS='1', WARMUP='0', USE_DOCKER='true', VERIFY_OUTPUT='true',
               STRICT_PARITY='true', STRICT_VERIFY='false', DOCKER_CPUS='2', DOCKER_MEMORY='5g')
    subprocess.run(['bash', 'scripts/benchmark.sh'], env=env, check=True)
    folder, = destination.iterdir()
    if tool == 'hexo':
        return inspect_run(folder, tool, pins('hexo-cli'), pins('hexo'))
    return inspect_run(folder, tool, pins(tool))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('package', choices=RELEASES)
    parser.add_argument('target', nargs='?', help='Omit for a current-version smoke test')
    args = parser.parse_args()
    tool = args.package.removesuffix('-cli')
    with tempfile.TemporaryDirectory() as tmp:
        before = build(tool, Path(tmp) / 'base')
        if not args.target:
            raise SystemExit(0)
        # Recreate the candidate from trusted base code and compare with the PR.
        pins(args.package, args.target)
        subprocess.run(['git', 'diff', '--exit-code', os.environ['CANDIDATE_SHA'], '--'], check=True)
        after = build(tool, Path(tmp) / 'candidate')
        compare(before, after)
        print(f'{tool}: all {len(CELLS)} workload/size combinations passed compatibility checks')
