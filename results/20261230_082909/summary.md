# SSG Benchmark Results (methodology v2)

**Generated:** Wed Dec 30 08:43:09 UTC 2026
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
| eleventy | 3.2.0 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| hexo | hexo-cli: 4.3.2 | Debian GNU/Linux 12 (bookworm) | v22.24.0 |
| hugo | hugo v0.173.2-7d9b685ae3e1024172ea3ad0aea8fc197643b5e6 linux/amd64 BuildDate=2026-12-27T14:59:10Z VendorInfo=gohugoio | Debian GNU/Linux 12 (bookworm) | native |
| hwaro | 1.3.0 | Debian GNU/Linux 13 (trixie) | native |
| jekyll | jekyll 4.4.1 | Debian GNU/Linux 12 (bookworm) | ruby 3.2.11 (2026-03-27 revision 5483bfc1ae) [x86_64-linux] |
| pelican | 4.12.0 | Debian GNU/Linux 12 (bookworm) | Python 3.12.16 |
| zola | zola 0.23.6 | Debian GNU/Linux 12 (bookworm) | native |

## Scenario: minimal

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 36 | 35 | 38 | 14.6 | 12 |
| hugo | 100 | 65 | 61 | 67 | 19.7 | 102 |
| hugo | 1000 | 323 | 310 | 327 | 65.4 | 1002 |
| zola | 10 | 33 | 33 | 33 | 15.9 | 13 |
| zola | 100 | 56 | 55 | 57 | 18.3 | 103 |
| zola | 1000 | 289 | 287 | 290 | 48.7 | 1003 |
| jekyll | 10 | 405 | 397 | 415 | 36.4 | 12 |
| jekyll | 100 | 457 | 450 | 465 | 39.3 | 102 |
| jekyll | 1000 | 1020 | 1013 | 1041 | 62.6 | 1002 |
| hwaro | 10 | 23 | 23 | 24 | 7.3 | 12 |
| hwaro | 100 | 38 | 38 | 39 | 11.5 | 102 |
| hwaro | 1000 | 206 | 179 | 209 | 52.0 | 1002 |
| eleventy | 10 | 318 | 305 | 323 | 46.5 | 12 |
| eleventy | 100 | 409 | 402 | 410 | 60.8 | 102 |
| eleventy | 1000 | 1263 | 1182 | 1297 | 143.1 | 1002 |
| pelican | 10 | 243 | 242 | 247 | 30.5 | 11 |
| pelican | 100 | 403 | 402 | 416 | 31.6 | 101 |
| pelican | 1000 | 2028 | 2021 | 2214 | 39.9 | 1001 |
| hexo | 10 | 332 | 332 | 334 | 44.2 | 12 |
| hexo | 100 | 474 | 469 | 517 | 68.9 | 102 |
| hexo | 1000 | 1605 | 1562 | 1631 | 208.2 | 1002 |

## Scenario: blog

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 62 | 61 | 62 | 25.7 | 24 |
| hugo | 100 | 96 | 96 | 99 | 34.2 | 123 |
| hugo | 1000 | 455 | 454 | 463 | 118.1 | 1113 |
| zola | 10 | 220 | 176 | 228 | 66.6 | 25 |
| zola | 100 | 280 | 262 | 297 | 71.3 | 124 |
| zola | 1000 | 1218 | 1211 | 1323 | 123.0 | 1114 |
| jekyll | 10 | 485 | 479 | 503 | 39.7 | 22 |
| jekyll | 100 | 531 | 529 | 548 | 44.8 | 121 |
| jekyll | 1000 | 1237 | 1209 | 1240 | 84.6 | 1111 |
| hwaro | 10 | 34 | 34 | 35 | 10.3 | 23 |
| hwaro | 100 | 57 | 56 | 57 | 16.5 | 122 |
| hwaro | 1000 | 276 | 257 | 289 | 64.4 | 1112 |
| eleventy | 10 | 383 | 375 | 390 | 58.9 | 22 |
| eleventy | 100 | 539 | 521 | 542 | 86.4 | 121 |
| eleventy | 1000 | 1736 | 1726 | 1758 | 173.1 | 1111 |
| pelican | 10 | 349 | 348 | 350 | 32.6 | 21 |
| pelican | 100 | 784 | 784 | 792 | 35.2 | 120 |
| pelican | 1000 | 4983 | 4948 | 5013 | 57.3 | 1110 |
| hexo | 10 | 499 | 492 | 509 | 63.5 | 22 |
| hexo | 100 | 725 | 725 | 726 | 104.9 | 121 |
| hexo | 1000 | 2228 | 2214 | 2247 | 356.4 | 1111 |

## Scenario: heavy

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 66 | 65 | 71 | 25.9 | 24 |
| hugo | 100 | 106 | 104 | 107 | 36.2 | 123 |
| hugo | 1000 | 766 | 760 | 782 | 143.8 | 1113 |
| zola | 10 | 184 | 170 | 202 | 66.2 | 25 |
| zola | 100 | 272 | 267 | 274 | 71.5 | 124 |
| zola | 1000 | 1240 | 1240 | 1279 | 122.5 | 1114 |
| jekyll | 10 | 481 | 477 | 487 | 39.5 | 22 |
| jekyll | 100 | 579 | 574 | 593 | 44.7 | 121 |
| jekyll | 1000 | 1632 | 1631 | 1661 | 84.1 | 1111 |
| hwaro | 10 | 36 | 35 | 36 | 10.8 | 23 |
| hwaro | 100 | 61 | 61 | 61 | 19.8 | 122 |
| hwaro | 1000 | 337 | 333 | 340 | 86.7 | 1112 |
| eleventy | 10 | 388 | 387 | 391 | 55.5 | 22 |
| eleventy | 100 | 551 | 543 | 554 | 88.7 | 121 |
| eleventy | 1000 | 2310 | 2297 | 2849 | 183.2 | 1111 |
| pelican | 10 | 353 | 353 | 357 | 32.8 | 21 |
| pelican | 100 | 809 | 807 | 835 | 35.5 | 120 |
| pelican | 1000 | 5193 | 5147 | 5486 | 59.1 | 1110 |
| hexo | 10 | 502 | 500 | 632 | 65.5 | 22 |
| hexo | 100 | 770 | 768 | 772 | 106.4 | 121 |
| hexo | 1000 | 3512 | 3495 | 3563 | 413.8 | 1111 |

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
