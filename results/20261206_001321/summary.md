# SSG Benchmark Results (methodology v2)

**Generated:** Sun Dec  6 00:27:51 UTC 2026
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
| eleventy | 3.1.8 | Debian GNU/Linux 12 (bookworm) | v22.23.5 |
| hexo | hexo-cli: 4.3.2 | Debian GNU/Linux 12 (bookworm) | v22.23.5 |
| hugo | hugo v0.169.0-1da10fc44701c566b1669cdb2d12638f155138bd linux/amd64 BuildDate=2026-10-27T14:52:20Z VendorInfo=gohugoio | Debian GNU/Linux 12 (bookworm) | native |
| hwaro | 1.0.0 | Debian GNU/Linux 13 (trixie) | native |
| jekyll | jekyll 4.4.1 | Debian GNU/Linux 12 (bookworm) | ruby 3.2.11 (2026-03-27 revision 5483bfc1ae) [x86_64-linux] |
| pelican | 4.12.0 | Debian GNU/Linux 12 (bookworm) | Python 3.12.16 |
| zola | zola 0.23.6 | Debian GNU/Linux 12 (bookworm) | native |

## Scenario: minimal

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 48 | 46 | 48 | 15.7 | 12 |
| hugo | 100 | 82 | 77 | 82 | 21.7 | 102 |
| hugo | 1000 | 333 | 323 | 390 | 75.2 | 1002 |
| zola | 10 | 35 | 34 | 36 | 15.9 | 13 |
| zola | 100 | 57 | 57 | 59 | 18.3 | 103 |
| zola | 1000 | 297 | 295 | 300 | 47.3 | 1003 |
| jekyll | 10 | 431 | 418 | 438 | 36.3 | 12 |
| jekyll | 100 | 477 | 477 | 505 | 39.4 | 102 |
| jekyll | 1000 | 1012 | 988 | 1153 | 62.0 | 1002 |
| hwaro | 10 | 26 | 26 | 28 | 13.2 | 12 |
| hwaro | 100 | 52 | 52 | 53 | 23.4 | 102 |
| hwaro | 1000 | 275 | 271 | 285 | 120.4 | 1002 |
| eleventy | 10 | 345 | 338 | 355 | 53.2 | 12 |
| eleventy | 100 | 438 | 433 | 439 | 68.9 | 102 |
| eleventy | 1000 | 1208 | 1206 | 1216 | 155.8 | 1002 |
| pelican | 10 | 253 | 251 | 260 | 30.6 | 11 |
| pelican | 100 | 425 | 419 | 425 | 32.0 | 101 |
| pelican | 1000 | 2046 | 2028 | 2065 | 39.8 | 1001 |
| hexo | 10 | 335 | 333 | 340 | 44.2 | 12 |
| hexo | 100 | 484 | 481 | 491 | 69.1 | 102 |
| hexo | 1000 | 1584 | 1539 | 1590 | 209.7 | 1002 |

## Scenario: blog

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 78 | 75 | 84 | 28.8 | 24 |
| hugo | 100 | 252 | 243 | 354 | 47.9 | 123 |
| hugo | 1000 | 1823 | 1758 | 1890 | 179.4 | 1113 |
| zola | 10 | 225 | 213 | 227 | 66.3 | 25 |
| zola | 100 | 288 | 275 | 328 | 71.6 | 124 |
| zola | 1000 | 1227 | 1218 | 1271 | 121.3 | 1114 |
| jekyll | 10 | 468 | 454 | 480 | 39.6 | 22 |
| jekyll | 100 | 586 | 545 | 644 | 44.9 | 121 |
| jekyll | 1000 | 1233 | 1232 | 1248 | 84.4 | 1111 |
| hwaro | 10 | 39 | 38 | 39 | 16.6 | 23 |
| hwaro | 100 | 77 | 77 | 77 | 31.2 | 122 |
| hwaro | 1000 | 378 | 369 | 429 | 139.3 | 1112 |
| eleventy | 10 | 394 | 389 | 396 | 56.8 | 22 |
| eleventy | 100 | 550 | 550 | 561 | 83.8 | 121 |
| eleventy | 1000 | 1767 | 1744 | 1785 | 178.2 | 1111 |
| pelican | 10 | 351 | 345 | 357 | 32.6 | 21 |
| pelican | 100 | 784 | 783 | 799 | 35.1 | 120 |
| pelican | 1000 | 4970 | 4960 | 4988 | 57.2 | 1110 |
| hexo | 10 | 493 | 492 | 494 | 63.3 | 22 |
| hexo | 100 | 734 | 724 | 749 | 104.1 | 121 |
| hexo | 1000 | 2279 | 2276 | 2288 | 383.2 | 1111 |

## Scenario: heavy

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 78 | 77 | 108 | 29.1 | 24 |
| hugo | 100 | 244 | 243 | 250 | 50.7 | 123 |
| hugo | 1000 | 2164 | 2049 | 2223 | 175.6 | 1113 |
| zola | 10 | 216 | 170 | 227 | 66.1 | 25 |
| zola | 100 | 277 | 270 | 356 | 71.3 | 124 |
| zola | 1000 | 1295 | 1292 | 1296 | 125.5 | 1114 |
| jekyll | 10 | 474 | 463 | 474 | 39.4 | 22 |
| jekyll | 100 | 584 | 577 | 606 | 44.6 | 121 |
| jekyll | 1000 | 1724 | 1699 | 1884 | 84.8 | 1111 |
| hwaro | 10 | 40 | 39 | 41 | 16.9 | 23 |
| hwaro | 100 | 81 | 79 | 82 | 34.1 | 122 |
| hwaro | 1000 | 524 | 519 | 562 | 238.9 | 1112 |
| eleventy | 10 | 409 | 391 | 410 | 57.3 | 22 |
| eleventy | 100 | 565 | 565 | 570 | 86.4 | 121 |
| eleventy | 1000 | 2431 | 2413 | 2535 | 182.4 | 1111 |
| pelican | 10 | 347 | 345 | 357 | 32.6 | 21 |
| pelican | 100 | 823 | 814 | 856 | 35.3 | 120 |
| pelican | 1000 | 5343 | 5209 | 5344 | 59.2 | 1110 |
| hexo | 10 | 489 | 487 | 495 | 64.3 | 22 |
| hexo | 100 | 785 | 777 | 882 | 106.5 | 121 |
| hexo | 1000 | 3605 | 3602 | 3623 | 416.4 | 1111 |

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
