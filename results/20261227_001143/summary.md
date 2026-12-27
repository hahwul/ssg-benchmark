# SSG Benchmark Results (methodology v2)

**Generated:** Sun Dec 27 00:28:15 UTC 2026
**SSGs:** hugo zola jekyll hwaro eleventy pelican hexo
**Scenarios:** minimal blog heavy
**Page counts:** 10 100 1000
**Iterations:** 3 (+1 warmup, cold builds, median reported)
**Execution order:** interleaved | **Build network:** none
**Seed:** 42 | **Docker:** cpus=2 mem=5g
**Corpus digest:** `minimal@10=8511a9689f568f90 minimal@100=8a490d1a37612ef7 minimal@1000=30714edb6c4a0644 blog@10=9b21d85c3e2db72a blog@100=959bd6d6fa756b49 blog@1000=033bc142b6b7f386 heavy@10=9b21d85c3e2db72a heavy@100=959bd6d6fa756b49 heavy@1000=033bc142b6b7f386` (same digest = same input bytes)

## Toolchain versions

Exactly what was measured. Timings from runs with different versions here
are not comparable, however similar the methodology.

| SSG | Version | Base image OS | Runtime |
|-----|---------|---------------|---------|
| eleventy | 3.1.8 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| hexo | hexo-cli: 4.3.2 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| hugo | hugo v0.169.0-1da10fc44701c566b1669cdb2d12638f155138bd linux/amd64 BuildDate=2026-10-27T14:52:20Z VendorInfo=gohugoio | Debian GNU/Linux 12 (bookworm) | native |
| hwaro | 1.0.0 | Debian GNU/Linux 13 (trixie) | native |
| jekyll | jekyll 4.4.1 | Debian GNU/Linux 12 (bookworm) | ruby 3.2.11 (2026-03-27 revision 5483bfc1ae) [x86_64-linux] |
| pelican | 4.12.0 | Debian GNU/Linux 12 (bookworm) | Python 3.12.16 |
| zola | zola 0.23.6 | Debian GNU/Linux 12 (bookworm) | native |

## Scenario: minimal

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 60 | 59 | 63 | 15.8 | 12 |
| hugo | 100 | 96 | 96 | 98 | 22.5 | 102 |
| hugo | 1000 | 398 | 394 | 429 | 77.9 | 1002 |
| zola | 10 | 41 | 41 | 41 | 15.9 | 13 |
| zola | 100 | 62 | 61 | 63 | 18.3 | 103 |
| zola | 1000 | 294 | 290 | 306 | 46.2 | 1003 |
| jekyll | 10 | 506 | 501 | 508 | 36.3 | 12 |
| jekyll | 100 | 583 | 571 | 601 | 39.4 | 102 |
| jekyll | 1000 | 1319 | 1306 | 1328 | 62.6 | 1002 |
| hwaro | 10 | 30 | 30 | 31 | 13.1 | 12 |
| hwaro | 100 | 57 | 56 | 58 | 23.4 | 102 |
| hwaro | 1000 | 333 | 330 | 340 | 120.3 | 1002 |
| eleventy | 10 | 435 | 422 | 451 | 52.7 | 12 |
| eleventy | 100 | 568 | 542 | 574 | 66.1 | 102 |
| eleventy | 1000 | 1597 | 1585 | 1608 | 153.7 | 1002 |
| pelican | 10 | 317 | 315 | 342 | 30.6 | 11 |
| pelican | 100 | 522 | 510 | 532 | 31.8 | 101 |
| pelican | 1000 | 2560 | 2535 | 2625 | 40.1 | 1001 |
| hexo | 10 | 432 | 427 | 435 | 43.8 | 12 |
| hexo | 100 | 632 | 627 | 637 | 68.7 | 102 |
| hexo | 1000 | 2081 | 2061 | 2094 | 206.9 | 1002 |

## Scenario: blog

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 102 | 101 | 111 | 29.2 | 24 |
| hugo | 100 | 304 | 303 | 321 | 48.4 | 123 |
| hugo | 1000 | 2291 | 2248 | 2606 | 177.5 | 1113 |
| zola | 10 | 211 | 209 | 214 | 66.3 | 25 |
| zola | 100 | 325 | 319 | 336 | 71.0 | 124 |
| zola | 1000 | 1465 | 1459 | 1472 | 119.6 | 1114 |
| jekyll | 10 | 605 | 598 | 623 | 39.8 | 22 |
| jekyll | 100 | 704 | 697 | 709 | 44.9 | 121 |
| jekyll | 1000 | 1633 | 1620 | 1649 | 84.4 | 1111 |
| hwaro | 10 | 45 | 44 | 45 | 16.6 | 23 |
| hwaro | 100 | 89 | 88 | 91 | 30.9 | 122 |
| hwaro | 1000 | 474 | 436 | 477 | 138.9 | 1112 |
| eleventy | 10 | 533 | 529 | 533 | 57.5 | 22 |
| eleventy | 100 | 734 | 718 | 742 | 83.8 | 121 |
| eleventy | 1000 | 2330 | 2287 | 2341 | 173.7 | 1111 |
| pelican | 10 | 453 | 450 | 455 | 32.6 | 21 |
| pelican | 100 | 1024 | 1010 | 1039 | 35.3 | 120 |
| pelican | 1000 | 6499 | 6467 | 6556 | 57.1 | 1110 |
| hexo | 10 | 664 | 657 | 666 | 63.3 | 22 |
| hexo | 100 | 968 | 967 | 969 | 104.9 | 121 |
| hexo | 1000 | 2968 | 2942 | 2975 | 385.5 | 1111 |

## Scenario: heavy

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 110 | 107 | 120 | 28.7 | 24 |
| hugo | 100 | 309 | 294 | 323 | 50.8 | 123 |
| hugo | 1000 | 2623 | 2604 | 2646 | 172.2 | 1113 |
| zola | 10 | 218 | 207 | 266 | 66.3 | 25 |
| zola | 100 | 410 | 345 | 488 | 71.2 | 124 |
| zola | 1000 | 1495 | 1488 | 1507 | 121.3 | 1114 |
| jekyll | 10 | 612 | 601 | 613 | 39.6 | 22 |
| jekyll | 100 | 747 | 745 | 755 | 44.6 | 121 |
| jekyll | 1000 | 2202 | 2200 | 2213 | 84.1 | 1111 |
| hwaro | 10 | 47 | 46 | 50 | 17.1 | 23 |
| hwaro | 100 | 92 | 89 | 92 | 34.1 | 122 |
| hwaro | 1000 | 598 | 594 | 601 | 238.4 | 1112 |
| eleventy | 10 | 539 | 537 | 553 | 60.9 | 22 |
| eleventy | 100 | 751 | 750 | 762 | 88.5 | 121 |
| eleventy | 1000 | 3101 | 3076 | 3129 | 181.0 | 1111 |
| pelican | 10 | 458 | 454 | 469 | 32.8 | 21 |
| pelican | 100 | 1046 | 1042 | 1059 | 35.3 | 120 |
| pelican | 1000 | 6926 | 6684 | 6956 | 59.2 | 1110 |
| hexo | 10 | 669 | 660 | 670 | 65.6 | 22 |
| hexo | 100 | 993 | 990 | 1005 | 108.9 | 121 |
| hexo | 1000 | 4617 | 4613 | 4652 | 412.9 | 1111 |

## Output parity check

Median HTML file counts per (scenario, page count). Large spreads mean
the SSGs are NOT doing comparable work — investigate before comparing times.
`UNDERCOUNT` means an SSG rendered fewer post pages than the corpus
contained, regardless of how many aggregate pages it emitted.
Machine-readable verdict: `parity.json`.

- minimal @ 10p: hugo=12 zola=13 jekyll=12 hwaro=12 eleventy=12 pelican=11 hexo=12 → OK
- minimal @ 100p: hugo=102 zola=103 jekyll=102 hwaro=102 eleventy=102 pelican=101 hexo=102 → OK
- minimal @ 1000p: hugo=1002 zola=1003 jekyll=1002 hwaro=1002 eleventy=1002 pelican=1001 hexo=1002 → OK
- blog @ 10p: hugo=24 zola=25 jekyll=22 hwaro=23 eleventy=22 pelican=21 hexo=22 → OK
- blog @ 100p: hugo=123 zola=124 jekyll=121 hwaro=122 eleventy=121 pelican=120 hexo=121 → OK
- blog @ 1000p: hugo=1113 zola=1114 jekyll=1111 hwaro=1112 eleventy=1111 pelican=1110 hexo=1111 → OK
- heavy @ 10p: hugo=24 zola=25 jekyll=22 hwaro=23 eleventy=22 pelican=21 hexo=22 → OK
- heavy @ 100p: hugo=123 zola=124 jekyll=121 hwaro=122 eleventy=121 pelican=120 hexo=121 → OK
- heavy @ 1000p: hugo=1113 zola=1114 jekyll=1111 hwaro=1112 eleventy=1111 pelican=1110 hexo=1111 → OK

## Scenario feature verification

Confirms the features each scenario promises are present in the emitted
HTML — highlighting, tag pages, feed, pagination, sidebar. An SSG that
silently skips one of these is doing less work than its rivals, which the
output-count parity check cannot detect. Per-SSG reports:
`verify_<ssg>_<scenario>_<pages>.json`.

| SSG | Scenario | Pages | Failed checks |
|-----|----------|-------|---------------|
| hugo | blog | 10 | pagination |
| zola | blog | 10 | pagination |
| jekyll | blog | 10 | pagination |
| hwaro | blog | 10 | pagination |
| eleventy | blog | 10 | pagination |
| pelican | blog | 10 | tag_pages feed pagination |
| hexo | blog | 10 | pagination |
| jekyll | blog | 100 | pagination |
| pelican | blog | 100 | tag_pages feed pagination |
| jekyll | blog | 1000 | pagination |
| pelican | blog | 1000 | tag_pages feed pagination |
| hugo | heavy | 10 | pagination |
| zola | heavy | 10 | pagination |
| jekyll | heavy | 10 | pagination |
| hwaro | heavy | 10 | pagination |
| eleventy | heavy | 10 | pagination |
| pelican | heavy | 10 | tag_pages feed pagination |
| hexo | heavy | 10 | pagination |
| jekyll | heavy | 100 | pagination |
| pelican | heavy | 100 | tag_pages feed pagination |
| jekyll | heavy | 1000 | pagination |
| pelican | heavy | 1000 | tag_pages feed pagination |

**Timings involving these SSGs are not comparable** until the cause is
fixed: they measure a smaller workload.

## Raw Data

See `results.csv` (per-iteration) and `config.json` (run settings).
