# SSG Benchmark Results (methodology v2)

**Generated:** Wed Dec 30 08:18:06 KST 2026
**SSGs:** hugo zola jekyll hwaro eleventy pelican hexo gatsby astro docusaurus
**Scenarios:** minimal blog heavy
**Page counts:** 1000
**Iterations:** 3 (+1 warmup, cold builds, median reported)
**Execution order:** interleaved | **Build network:** none
**Seed:** 42 | **Docker:** cpus=4 mem=4g
**Corpus digest:** `minimal@1000=30714edb6c4a0644 blog@1000=033bc142b6b7f386 heavy@1000=033bc142b6b7f386` (same digest = same input bytes)

## Toolchain versions

Exactly what was measured. Timings from runs with different versions here
are not comparable, however similar the methodology.

| SSG | Version | Base image OS | Runtime |
|-----|---------|---------------|---------|
| astro | astro  v7.5.4 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| docusaurus | 3.10.2 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| eleventy | 3.2.0 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| gatsby | Gatsby CLI version: 5.16.1 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| hexo | hexo-cli: 4.3.2 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| hugo | hugo v0.173.2-7d9b685ae3e1024172ea3ad0aea8fc197643b5e6 linux/arm64 BuildDate=2026-12-27T14:59:10Z VendorInfo=gohugoio | Debian GNU/Linux 12 (bookworm) | native |
| hwaro | 1.3.0 | Debian GNU/Linux 13 (trixie) | native |
| jekyll | jekyll 4.4.1 | Debian GNU/Linux 12 (bookworm) | ruby 3.2.11 (2026-03-27 revision 5483bfc1ae) [aarch64-linux] |
| pelican | 4.12.0 | Debian GNU/Linux 12 (bookworm) | Python 3.12.16 |
| zola | zola 0.23.6 | Debian GNU/Linux 12 (bookworm) | native |

## Scenario: minimal

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 1000 | 620 | 614 | 666 | 79.2 | 1002 |
| zola | 1000 | 478 | 428 | 736 | 50.5 | 1003 |
| jekyll | 1000 | 1785 | 1731 | 1811 | 74.2 | 1002 |
| hwaro | 1000 | 557 | 483 | 623 | 56.9 | 1002 |
| eleventy | 1000 | 1381 | 1218 | 1515 | 149.0 | 1002 |
| pelican | 1000 | 1567 | 1272 | 1752 | 43.3 | 1001 |
| hexo | 1000 | 1435 | 1269 | 1830 | 205.1 | 1002 |
| gatsby | 1000 | 37567 | 37254 | 37909 | 3500.1 | 1002 |
| astro | 1000 | 4651 | 4189 | 4711 | 638.7 | 1001 |
| docusaurus | 1000 | 31409 | 29802 | 32500 | 2323.7 | 1103 |

## Scenario: blog

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 1000 | 717 | 681 | 780 | 106.0 | 1113 |
| zola | 1000 | 997 | 991 | 1027 | 121.2 | 1114 |
| jekyll | 1000 | 3883 | 3041 | 4012 | 103.2 | 1111 |
| hwaro | 1000 | 631 | 602 | 730 | 62.5 | 1112 |
| eleventy | 1000 | 1670 | 1560 | 1905 | 189.8 | 1111 |
| pelican | 1000 | 3168 | 2786 | 3210 | 52.2 | 1110 |
| hexo | 1000 | 2001 | 1822 | 2144 | 336.6 | 1111 |

## Scenario: heavy

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 1000 | 712 | 691 | 891 | 137.1 | 1113 |
| zola | 1000 | 900 | 852 | 980 | 121.9 | 1114 |
| jekyll | 1000 | 3227 | 3140 | 3765 | 105.6 | 1111 |
| hwaro | 1000 | 648 | 641 | 673 | 61.9 | 1112 |
| eleventy | 1000 | 1770 | 1768 | 2082 | 193.7 | 1111 |
| pelican | 1000 | 2797 | 2603 | 2894 | 52.4 | 1110 |
| hexo | 1000 | 2388 | 2379 | 2467 | 382.1 | 1111 |

## Output parity check

Median HTML file counts per (scenario, page count). Large spreads mean
the SSGs are NOT doing comparable work — investigate before comparing times.
`UNDERCOUNT` means an SSG rendered fewer post pages than the corpus
contained, regardless of how many aggregate pages it emitted.
Machine-readable verdict: `parity.json`.

- minimal @ 1000p: hugo=1002 zola=1003 jekyll=1002 hwaro=1002 eleventy=1002 pelican=1001 hexo=1002 gatsby=1002 astro=1001 docusaurus=1103 → OK
- blog @ 1000p: hugo=1113 zola=1114 jekyll=1111 hwaro=1112 eleventy=1111 pelican=1110 hexo=1111 → OK
- heavy @ 1000p: hugo=1113 zola=1114 jekyll=1111 hwaro=1112 eleventy=1111 pelican=1110 hexo=1111 → OK

## Scenario feature verification

Confirms the features each scenario promises are present in the emitted
HTML — highlighting, tag pages, feed, pagination, sidebar. An SSG that
silently skips one of these is doing less work than its rivals, which the
output-count parity check cannot detect. Per-SSG reports:
`verify_<ssg>_<scenario>_<pages>.json`.

| SSG | Scenario | Pages | Failed checks |
|-----|----------|-------|---------------|
| jekyll | blog | 1000 | pagination |
| pelican | blog | 1000 | tag_pages feed pagination |
| jekyll | heavy | 1000 | pagination |
| pelican | heavy | 1000 | tag_pages feed pagination |

**Timings involving these SSGs are not comparable** until the cause is
fixed: they measure a smaller workload.

## Raw Data

See `results.csv` (per-iteration) and `config.json` (run settings).
