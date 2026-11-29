# SSG Benchmark Results (methodology v2)

**Generated:** Sun Nov 29 00:28:14 UTC 2026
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
| hugo | 10 | 50 | 46 | 131 | 15.4 | 12 |
| hugo | 100 | 74 | 74 | 78 | 21.9 | 102 |
| hugo | 1000 | 336 | 335 | 368 | 73.7 | 1002 |
| zola | 10 | 36 | 36 | 36 | 15.7 | 13 |
| zola | 100 | 58 | 56 | 59 | 18.1 | 103 |
| zola | 1000 | 299 | 297 | 302 | 45.7 | 1003 |
| jekyll | 10 | 447 | 431 | 451 | 36.3 | 12 |
| jekyll | 100 | 490 | 477 | 490 | 39.6 | 102 |
| jekyll | 1000 | 1072 | 1059 | 1126 | 62.6 | 1002 |
| hwaro | 10 | 27 | 26 | 27 | 13.1 | 12 |
| hwaro | 100 | 51 | 49 | 51 | 23.4 | 102 |
| hwaro | 1000 | 287 | 287 | 300 | 121.9 | 1002 |
| eleventy | 10 | 345 | 333 | 347 | 53.3 | 12 |
| eleventy | 100 | 432 | 425 | 434 | 64.8 | 102 |
| eleventy | 1000 | 1226 | 1216 | 1255 | 155.7 | 1002 |
| pelican | 10 | 254 | 253 | 262 | 30.6 | 11 |
| pelican | 100 | 421 | 413 | 424 | 31.8 | 101 |
| pelican | 1000 | 2095 | 2092 | 2127 | 40.1 | 1001 |
| hexo | 10 | 348 | 347 | 352 | 44.0 | 12 |
| hexo | 100 | 481 | 479 | 484 | 69.2 | 102 |
| hexo | 1000 | 1561 | 1560 | 1729 | 208.0 | 1002 |

## Scenario: blog

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 78 | 75 | 88 | 29.2 | 24 |
| hugo | 100 | 232 | 229 | 233 | 49.7 | 123 |
| hugo | 1000 | 1909 | 1865 | 2104 | 173.3 | 1113 |
| zola | 10 | 175 | 175 | 176 | 66.3 | 25 |
| zola | 100 | 334 | 292 | 348 | 71.3 | 124 |
| zola | 1000 | 1317 | 1246 | 1343 | 121.0 | 1114 |
| jekyll | 10 | 488 | 478 | 493 | 39.6 | 22 |
| jekyll | 100 | 582 | 569 | 670 | 44.9 | 121 |
| jekyll | 1000 | 1304 | 1284 | 1324 | 84.1 | 1111 |
| hwaro | 10 | 37 | 37 | 38 | 16.4 | 23 |
| hwaro | 100 | 76 | 75 | 78 | 31.1 | 122 |
| hwaro | 1000 | 402 | 373 | 409 | 140.6 | 1112 |
| eleventy | 10 | 392 | 389 | 409 | 57.5 | 22 |
| eleventy | 100 | 557 | 554 | 561 | 87.7 | 121 |
| eleventy | 1000 | 1798 | 1788 | 1832 | 177.6 | 1111 |
| pelican | 10 | 355 | 350 | 357 | 32.6 | 21 |
| pelican | 100 | 804 | 804 | 847 | 35.1 | 120 |
| pelican | 1000 | 5116 | 5003 | 5573 | 57.1 | 1110 |
| hexo | 10 | 507 | 504 | 516 | 62.9 | 22 |
| hexo | 100 | 740 | 733 | 759 | 105.4 | 121 |
| hexo | 1000 | 2357 | 2306 | 2488 | 354.3 | 1111 |

## Scenario: heavy

| SSG | Pages | Median (ms) | Min | Max | Peak Mem (MB) | HTML files |
|-----|-------|-------------|-----|-----|----------------|------------|
| hugo | 10 | 81 | 78 | 87 | 28.4 | 24 |
| hugo | 100 | 253 | 251 | 269 | 51.9 | 123 |
| hugo | 1000 | 2169 | 2095 | 2186 | 174.9 | 1113 |
| zola | 10 | 180 | 174 | 191 | 66.1 | 25 |
| zola | 100 | 268 | 266 | 276 | 71.1 | 124 |
| zola | 1000 | 1277 | 1248 | 1307 | 125.2 | 1114 |
| jekyll | 10 | 510 | 507 | 514 | 39.7 | 22 |
| jekyll | 100 | 629 | 622 | 630 | 44.6 | 121 |
| jekyll | 1000 | 1771 | 1737 | 1822 | 85.1 | 1111 |
| hwaro | 10 | 41 | 40 | 42 | 16.9 | 23 |
| hwaro | 100 | 81 | 74 | 82 | 34.1 | 122 |
| hwaro | 1000 | 516 | 515 | 524 | 237.4 | 1112 |
| eleventy | 10 | 412 | 410 | 412 | 60.1 | 22 |
| eleventy | 100 | 585 | 571 | 604 | 85.5 | 121 |
| eleventy | 1000 | 2457 | 2365 | 2577 | 181.5 | 1111 |
| pelican | 10 | 363 | 357 | 373 | 32.8 | 21 |
| pelican | 100 | 845 | 829 | 861 | 35.3 | 120 |
| pelican | 1000 | 5291 | 5189 | 5405 | 59.2 | 1110 |
| hexo | 10 | 507 | 502 | 512 | 64.3 | 22 |
| hexo | 100 | 771 | 770 | 776 | 106.1 | 121 |
| hexo | 1000 | 3608 | 3583 | 3632 | 385.6 | 1111 |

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
