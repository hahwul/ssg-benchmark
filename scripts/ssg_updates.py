#!/usr/bin/env python3
"""Discover stable SSG releases and update only exact, synchronized pins."""
import argparse
import json
import os
import re
import sys
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
SITES = ('sites', 'scenarios/blog', 'scenarios/heavy')
GITHUB = 'https://api.github.com/repos/'
RELEASES = {
    'hugo': (GITHUB + 'gohugoio/hugo/releases/latest', 'tag_name'),
    'zola': (GITHUB + 'getzola/zola/releases/latest', 'tag_name'),
    'hwaro': (GITHUB + 'hahwul/hwaro/releases/latest', 'tag_name'),
    'jekyll': ('https://rubygems.org/api/v1/gems/jekyll.json', 'version'),
    'eleventy': ('https://registry.npmjs.org/@11ty%2feleventy/latest', 'version'),
    'pelican': ('https://pypi.org/pypi/pelican/json', 'info.version'),
    'hexo-cli': ('https://registry.npmjs.org/hexo-cli/latest', 'version'),
    'hexo': ('https://registry.npmjs.org/hexo/latest', 'version'),
}


def version(value):
    if not re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+', value):
        raise ValueError(f'Expected a stable version, got {value!r}')
    return tuple(map(int, value.split('.')))


def latest(package):
    url, field = RELEASES[package]
    headers = {}
    if url.startswith(GITHUB) and os.environ.get('GH_TOKEN'):
        headers['Authorization'] = 'Bearer ' + os.environ['GH_TOKEN']
    with urlopen(Request(url, headers=headers), timeout=20) as response:
        data = json.load(response)
    if data.get('draft') or data.get('prerelease'):
        raise ValueError('Expected a published stable release')
    for key in field.split('.'):
        data = data[key]
    if field == 'tag_name':
        if not data.startswith('v'):
            raise ValueError('Expected a v-prefixed release tag')
        return data[1:]
    return data


def pin_lines(package):
    """One capture per pin. Keep file formatting and unrelated dependencies intact."""
    number = r'([0-9]+\.[0-9]+\.[0-9]+)'
    if package == 'hexo':
        for site in SITES:
            yield f'{site}/hexo/package.json', r'^ *"hexo": "' + number + r'",?$'
        return
    key = package.upper().replace('-', '_') + '_VERSION='
    line = key + ('v' if package == 'hwaro' else '') + number + '$'
    yield 'docker/versions.env', '^' + line
    yield 'docker/Dockerfile.' + package.removesuffix('-cli'), '^ARG ' + line
    if package == 'jekyll':
        for site in SITES:
            yield f'{site}/jekyll/Gemfile', r'^gem "jekyll", "' + number + '"$'


def pins(package, target=None):
    if package not in RELEASES:
        raise ValueError('Unsupported package')
    edits = {}
    current = None
    for filename, pattern in pin_lines(package):
        path = ROOT / filename
        text = path.read_text()
        matches = list(re.finditer(pattern, text, re.MULTILINE))
        if len(matches) != 1 or (current and matches[0][1] != current):
            raise ValueError(f'Missing, duplicate or inconsistent {package} pin in {filename}')
        current = matches[0][1]
        if target:
            start, end = matches[0].span(1)
            edits[path] = text[:start] + target + text[end:]
    if target:
        if version(target) <= version(current):
            raise ValueError(f'{package} must increase from {current}')
        for path, text in edits.items():
            path.write_text(text)
    return current


def plan():
    updates = []
    failed = []
    for package in RELEASES:
        try:
            current, target = pins(package), latest(package)
            if version(target) > version(current):
                updates.append(dict(package=package, current=current, target=target))
            print(f'{package}: pinned {current}, latest {target}', file=sys.stderr)
        except (OSError, KeyError, ValueError, TypeError) as error:
            print(f'::error::Could not check {package}: {error}', file=sys.stderr)
            failed.append(package)
    # Do not suppress healthy packages when one registry is unavailable.
    if 'GITHUB_OUTPUT' in os.environ:
        with open(os.environ['GITHUB_OUTPUT'], 'a') as out:
            print('updates=' + json.dumps(updates), file=out)
            print('failed=' + ','.join(failed), file=out)
    print(json.dumps(updates, indent=2))
    return failed


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('package', choices=RELEASES, nargs='?')
    parser.add_argument('target', nargs='?')
    args = parser.parse_args()
    if args.package is None:
        errors = plan()
        sys.exit(bool(errors) and "GITHUB_OUTPUT" not in os.environ)
    if not args.target:
        parser.error('A target version is required')
    pins(args.package, args.target)
