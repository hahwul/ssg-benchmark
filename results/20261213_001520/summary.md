# SSG Benchmark Results (methodology v2)

**Generated:** Sun Dec 13 00:29:56 UTC 2026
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
| hugo | 10 | 52 | 50 | 55 | 15.2 | 12 |
| hugo | 100 | 83 | 77 | 83 | 21.7 | 102 |
| hugo | 1000 | 343 | 339 | 357 | 74.7 | 1002 |
| zola | 10 | 36 | 35 | 38 | 15.9 | 13 |
| zola | 100 | 60 | 60 | 61 | 18.2 | 103 |
| zola | 1000 | 311 | 306 | 311 | 46.7 | 1003 |
| jekyll | 10 | 470 | 461 | 482 | 36.3 | 12 |
| jekyll | 100 | 510 | 509 | 533 | 39.5 | 102 |
| jekyll | 1000 | 1107 | 1094 | 1162 | 62.3 | 1002 |
| hwaro | 10 | 27 | 26 | 28 | 13.1 | 12 |
| hwaro | 100 | 53 | 49 | 53 | 23.4 | 102 |
| hwaro | 1000 | 284 | 280 | 293 | 121.9 | 1002 |
| eleventy | 10 | 370 | 359 | 386 | 53.2 | 12 |
| eleventy | 100 | 454 | 450 | 459 | 66.4 | 102 |
| eleventy | 1000 | 1276 | 1276 | 1400 | 155.3 | 1002 |
| pelican | 10 | 287 | 258 | 297 | 30.6 | 11 |
| pelican | 100 | 424 | 420 | 436 | 31.8 | 101 |
| pelican | 1000 | 2080 | 2056 | 2081 | 40.1 | 1001 |
| hexo | 10 | 360 | 357 | 362 | 44.0 | 12 |
| hexo | 100 | 511 | 501 | 514 | 67.8 | 102 |
| hexo | 1000 | 1659 | 1649 | 1687 | 188.8 | 1002 |

## Scenario: blog

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 80 | 79 | 87 | 29.4 | 24 |
| hugo | 100 | 252 | 241 | 269 | 46.7 | 123 |
| hugo | 1000 | 1974 | 1936 | 2184 | 174.0 | 1113 |
| zola | 10 | 207 | 193 | 225 | 67.7 | 25 |
| zola | 100 | 283 | 273 | 335 | 71.8 | 124 |
| zola | 1000 | 1303 | 1275 | 1310 | 122.0 | 1114 |
| jekyll | 10 | 530 | 522 | 530 | 39.6 | 22 |
| jekyll | 100 | 608 | 598 | 615 | 44.8 | 121 |
| jekyll | 1000 | 1386 | 1348 | 1410 | 84.4 | 1111 |
| hwaro | 10 | 41 | 38 | 42 | 16.7 | 23 |
| hwaro | 100 | 78 | 75 | 79 | 30.9 | 122 |
| hwaro | 1000 | 401 | 391 | 409 | 139.2 | 1112 |
| eleventy | 10 | 427 | 419 | 429 | 57.2 | 22 |
| eleventy | 100 | 583 | 579 | 594 | 87.8 | 121 |
| eleventy | 1000 | 1852 | 1827 | 1866 | 180.9 | 1111 |
| pelican | 10 | 375 | 371 | 395 | 32.6 | 21 |
| pelican | 100 | 857 | 845 | 862 | 35.1 | 120 |
| pelican | 1000 | 5398 | 5367 | 5452 | 57.3 | 1110 |
| hexo | 10 | 528 | 524 | 535 | 62.9 | 22 |
| hexo | 100 | 758 | 757 | 809 | 104.2 | 121 |
| hexo | 1000 | 2373 | 2363 | 2407 | 383.3 | 1111 |

## Scenario: heavy

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 84 | 83 | 88 | 29.1 | 24 |
| hugo | 100 | 257 | 252 | 268 | 50.9 | 123 |
| hugo | 1000 | 2264 | 2226 | 2297 | 177.6 | 1113 |
| zola | 10 | 186 | 176 | 191 | 66.3 | 25 |
| zola | 100 | 332 | 276 | 337 | 71.3 | 124 |
| zola | 1000 | 1288 | 1276 | 1328 | 125.5 | 1114 |
| jekyll | 10 | 538 | 528 | 545 | 39.6 | 22 |
| jekyll | 100 | 654 | 598 | 663 | 44.6 | 121 |
| jekyll | 1000 | 1880 | 1865 | 1881 | 84.1 | 1111 |
| hwaro | 10 | 42 | 41 | 43 | 17.1 | 23 |
| hwaro | 100 | 83 | 83 | 87 | 33.9 | 122 |
| hwaro | 1000 | 532 | 526 | 533 | 238.2 | 1112 |
| eleventy | 10 | 429 | 428 | 433 | 60.5 | 22 |
| eleventy | 100 | 609 | 600 | 621 | 87.6 | 121 |
| eleventy | 1000 | 2473 | 2394 | 2942 | 181.3 | 1111 |
| pelican | 10 | 401 | 393 | 402 | 32.5 | 21 |
| pelican | 100 | 886 | 856 | 899 | 35.6 | 120 |
| pelican | 1000 | 5571 | 5568 | 5731 | 59.3 | 1110 |
| hexo | 10 | 536 | 532 | 540 | 64.7 | 22 |
| hexo | 100 | 799 | 788 | 810 | 106.3 | 121 |
| hexo | 1000 | 3662 | 3611 | 3686 | 382.0 | 1111 |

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
