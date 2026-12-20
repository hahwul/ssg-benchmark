# SSG Benchmark Results (methodology v2)

**Generated:** Sun Dec 20 00:27:20 UTC 2026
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
| hugo | 10 | 57 | 57 | 60 | 15.9 | 12 |
| hugo | 100 | 92 | 88 | 98 | 22.0 | 102 |
| hugo | 1000 | 394 | 380 | 399 | 78.5 | 1002 |
| zola | 10 | 41 | 41 | 42 | 15.9 | 13 |
| zola | 100 | 62 | 61 | 63 | 18.4 | 103 |
| zola | 1000 | 285 | 275 | 297 | 46.2 | 1003 |
| jekyll | 10 | 508 | 504 | 521 | 36.4 | 12 |
| jekyll | 100 | 586 | 571 | 594 | 39.3 | 102 |
| jekyll | 1000 | 1243 | 1208 | 1305 | 62.4 | 1002 |
| hwaro | 10 | 31 | 30 | 31 | 13.1 | 12 |
| hwaro | 100 | 57 | 57 | 58 | 23.2 | 102 |
| hwaro | 1000 | 315 | 310 | 331 | 120.9 | 1002 |
| eleventy | 10 | 419 | 419 | 431 | 57.0 | 12 |
| eleventy | 100 | 539 | 530 | 541 | 65.0 | 102 |
| eleventy | 1000 | 1450 | 1431 | 1456 | 155.0 | 1002 |
| pelican | 10 | 315 | 312 | 317 | 30.6 | 11 |
| pelican | 100 | 529 | 507 | 545 | 31.8 | 101 |
| pelican | 1000 | 2503 | 2489 | 2512 | 40.0 | 1001 |
| hexo | 10 | 426 | 425 | 429 | 43.5 | 12 |
| hexo | 100 | 632 | 588 | 637 | 68.8 | 102 |
| hexo | 1000 | 1883 | 1881 | 1897 | 209.3 | 1002 |

## Scenario: blog

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 98 | 96 | 104 | 28.5 | 24 |
| hugo | 100 | 290 | 290 | 292 | 46.2 | 123 |
| hugo | 1000 | 2179 | 2168 | 2614 | 172.9 | 1113 |
| zola | 10 | 218 | 216 | 219 | 66.3 | 25 |
| zola | 100 | 324 | 324 | 325 | 71.1 | 124 |
| zola | 1000 | 1552 | 1483 | 1567 | 119.4 | 1114 |
| jekyll | 10 | 603 | 598 | 627 | 39.6 | 22 |
| jekyll | 100 | 670 | 669 | 671 | 44.8 | 121 |
| jekyll | 1000 | 1447 | 1425 | 1452 | 84.2 | 1111 |
| hwaro | 10 | 45 | 45 | 47 | 16.7 | 23 |
| hwaro | 100 | 88 | 87 | 88 | 30.9 | 122 |
| hwaro | 1000 | 452 | 428 | 482 | 139.1 | 1112 |
| eleventy | 10 | 512 | 503 | 512 | 57.6 | 22 |
| eleventy | 100 | 684 | 675 | 722 | 87.1 | 121 |
| eleventy | 1000 | 2116 | 2104 | 2148 | 176.5 | 1111 |
| pelican | 10 | 447 | 436 | 456 | 32.5 | 21 |
| pelican | 100 | 982 | 976 | 987 | 35.3 | 120 |
| pelican | 1000 | 6356 | 6303 | 6380 | 57.3 | 1110 |
| hexo | 10 | 637 | 627 | 640 | 64.3 | 22 |
| hexo | 100 | 902 | 890 | 905 | 106.4 | 121 |
| hexo | 1000 | 2740 | 2729 | 2836 | 383.8 | 1111 |

## Scenario: heavy

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 101 | 99 | 104 | 29.4 | 24 |
| hugo | 100 | 301 | 297 | 306 | 49.8 | 123 |
| hugo | 1000 | 2489 | 2470 | 2547 | 174.0 | 1113 |
| zola | 10 | 219 | 213 | 220 | 66.4 | 25 |
| zola | 100 | 360 | 350 | 381 | 71.8 | 124 |
| zola | 1000 | 1537 | 1478 | 1560 | 123.3 | 1114 |
| jekyll | 10 | 610 | 593 | 615 | 39.6 | 22 |
| jekyll | 100 | 722 | 718 | 735 | 44.6 | 121 |
| jekyll | 1000 | 2064 | 2064 | 2097 | 84.7 | 1111 |
| hwaro | 10 | 46 | 46 | 47 | 16.9 | 23 |
| hwaro | 100 | 94 | 93 | 94 | 34.0 | 122 |
| hwaro | 1000 | 610 | 600 | 611 | 236.6 | 1112 |
| eleventy | 10 | 512 | 509 | 516 | 56.4 | 22 |
| eleventy | 100 | 725 | 695 | 730 | 88.2 | 121 |
| eleventy | 1000 | 2899 | 2882 | 2924 | 180.9 | 1111 |
| pelican | 10 | 456 | 445 | 459 | 32.6 | 21 |
| pelican | 100 | 1012 | 1010 | 1041 | 35.3 | 120 |
| pelican | 1000 | 6605 | 6542 | 6721 | 59.2 | 1110 |
| hexo | 10 | 636 | 634 | 637 | 65.5 | 22 |
| hexo | 100 | 935 | 933 | 970 | 107.4 | 121 |
| hexo | 1000 | 4352 | 4345 | 4375 | 410.7 | 1111 |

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
