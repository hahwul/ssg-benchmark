# SSG Benchmark Repository

This repository is for benchmarking Static Site Generators (SSGs), primarily to analyze and identify performance issues in my own SSG, [hwaro](https://github.com/hahwul/hwaro).

## Purpose

- **Focus on self-improvement**: Not for comparing with other SSGs, but to find hwaro's flaws (e.g., build speed, memory usage, scaling).
- **Use as an experimental space** to enhance hwaro.
- **Objectively assess** strengths and weaknesses via benchmarks.

## Benchmarks Measured

- Build time for various site sizes (10, 100, 1000, 5000+ pages), measured
  **inside the container** (no Docker start/stop overhead), median of N cold builds
- Peak memory usage (container cgroup)
- Output HTML file count, with a cross-SSG **parity check** that flags runs
  where SSGs did different amounts of work

Three workload scenarios isolate different subsystems (see [METHODOLOGY.md](METHODOLOGY.md)):

| Scenario | Workload |
|----------|----------|
| `minimal` | Pure markdown → HTML pipeline, all extras off |
| `blog` | Realistic blog: tag pages, pagination (10/page), feed, build-time syntax highlighting |
| `heavy` | Blog + template-heavy layouts: sidebar on every page (recent posts + tag cloud), breadcrumbs, prev/next navigation |

All SSGs build **byte-identical markdown bodies** generated from a fixed seed,
so results are reproducible and directly comparable within a scenario.

## Dashboard

Run `make site` with Python 3 and Hwaro installed, then serve the generated
dashboard with `python3 -m http.server 8080 --directory site`.

The dashboard opens the latest Minimal run that passed output parity on the
GitHub Actions reference profile (methodology v2, Linux x86_64, Docker limits
of 2 CPUs and 5 GiB). If none exists it opens the latest available run for
that workload. Choose another environment to inspect local results. Each
history uses the same source, host OS and architecture, resource limits,
methodology, workload and page count. Hosted runner hardware can still vary.

The time chart shows the range of individual builds in the selected run.
When multiple runs passed parity with the same recorded tool version, the
second range spans their medians through the selected date. CLI labels
refer to the measured command-line tool.

**Throughput** divides the input page count by median build time in seconds.
Higher values rank first. Generated tag pages, feeds and other output files
do not increase the input count. In **All workloads**, the percentages below
build times show `(workload median / Minimal median - 1) × 100` for the same
generator, run and input size. A missing or zero baseline gives no comparison.

**Feature checks** links to the recorded output reports for each generator
and workload at the selected size. An asterisk marks a flagged measurement.
The timings remain visible, but the generated sites may differ. For example,
the pagination check expects at least two pagination pages even with only
10 inputs. HTML count parity is a separate run-wide check. In `data.json`,
`verification` maps each `<ssg>_<scenario>_<pages>` to the names of failed
checks. An empty list means all checks passed. A missing key means the
report was unavailable.

The source is recorded in each run's `config.json`. For older runs,
`results/run-sources.tsv` records the origin from repository history.
The page scaling view shows its own run selector because some runs only
measure one size.

## Target SSGs

| SSG | Language | Description |
|-----|----------|-------------|
| [hwaro](https://github.com/hahwul/hwaro) | Crystal| Lightweight and fast static site generator |
| [Hugo](https://gohugo.io/) | Go | The world's fastest framework for building websites |
| [Zola](https://www.getzola.org/) | Rust | A fast static site generator in a single binary |
| [Jekyll](https://jekyllrb.com/) | Ruby | Transform your plain text into static websites |
| [Blades](https://github.com/grego/blades) | Rust | A fast & flexible static site generator |
| [Astro](https://astro.build/) | JavaScript | The web framework for content-driven websites |
| [Docusaurus](https://docusaurus.io/) | JavaScript | A React-based static site generator by Meta |

## Requirements

- **Docker** (recommended) - For isolated, reproducible benchmark environments
- **Bash** - Shell script execution
- **Make** (optional) - For convenient command shortcuts

### Optional (for local benchmarks without Docker)

- Hugo
- Zola
- Jekyll (Ruby + Bundler)
- Blades
- Hwaro

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/hahwul/ssg-benchmark.git
cd ssg-benchmark
```

### 2. Check dependencies

```bash
make install-deps
```

### 3. Run a quick test

```bash
make quick-test
```

### 4. Run full benchmark

```bash
make benchmark
```

## Usage

### Using Make (Recommended)

```bash
# Show all available commands
make help

# Build Docker images for all SSGs
make docker-build

# Run benchmark with default settings
make benchmark

# Quick test (10 pages, 1 iteration)
make quick-test

# Full comprehensive test (10-10000 pages, 5 iterations)
make full-test

# Benchmark specific SSG
make benchmark-hugo
make benchmark-zola
make benchmark-jekyll
make benchmark-blades
make benchmark-hwaro

# Released hwaro vs. hwaro built from main (see "Tracking hwaro's own changes")
make benchmark-hwaro-main

# Clean generated content
make clean

# View latest results
make report
```

### Using Shell Scripts Directly

```bash
# Make scripts executable
chmod +x scripts/*.sh

# Run benchmark with custom settings
PAGE_COUNTS="100 500 1000" \
ITERATIONS=5 \
SSGS="hugo zola" \
./scripts/benchmark.sh

# Run the blog and heavy scenarios (see METHODOLOGY.md)
./scripts/benchmark.sh -n blog,heavy -s hugo,zola,hwaro

# Generate test content manually (deterministic, seeded)
./scripts/generate-content.sh --ssg hugo --count 1000 --scenario blog --output ./test-site

# Run without Docker (requires local SSG installations)
USE_DOCKER=false ./scripts/benchmark.sh
```

### Using Docker Compose

```bash
# Build all images
docker-compose build

# Run specific SSG benchmark
docker-compose run hugo
docker-compose run zola

# Run full benchmark suite
docker-compose --profile benchmark up benchmark-runner
```

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PAGE_COUNTS` | `1000` | Space-separated list of page counts to test |
| `ITERATIONS` | `3` | Recorded iterations per benchmark (median reported) |
| `WARMUP` | `1` | Unrecorded warmup builds per combination |
| `SCENARIOS` | `minimal` | Scenarios to run: `minimal`, `blog`, `heavy` |
| `SSGS` | all supported | Space-separated list of SSGs to test |
| `SEED` | `42` | Content generation seed (determinism) |
| `USE_DOCKER` | `true` | Use Docker containers for isolation |
| `DOCKER_CPUS` | `4` | CPU limit per container (clamped to the host's CPU count) |
| `DOCKER_MEMORY` | `4g` | Memory limit per container (swap disabled) |
| `DOCKER_CPUSET` | – | Optional CPU pinning, e.g. `0-3` |
| `BUILD_NETWORK` | `none` | Network for timed builds; `bridge` only for debugging |
| `EXEC_ORDER` | `interleaved` | `interleaved` round-robins iterations across SSGs; `sequential` batches them |
| `VERIFY_OUTPUT` | `true` | Check that each scenario's features reached the HTML |
| `STRICT_VERIFY` | `false` | Fail the run when a feature check fails |
| `STRICT_PARITY` | `false` | Fail the run when the output-parity guard fires |
| `VERBOSE` | `false` | Enable verbose output |

SSG versions are **not** configured here — they are pinned in
[`docker/versions.env`](docker/versions.env) and passed to every image build.

### Automatic SSG release updates

**SSG release updates** checks stable releases every Wednesday at 03:23 UTC.
You can also run it from Actions on `main`. It tracks Hugo, Zola, Hwaro,
Jekyll, Eleventy, Pelican and Hexo. Hexo's CLI and site runtime have separate
pins. Base images, plugins and the optional `hwaro-main` comparison stay
outside this workflow.

Each higher stable version gets a separate PR. The updater synchronizes Docker
defaults and the matching site manifests. A read-only job builds both pins
on one runner across Minimal, Blog and Heavy at 10, 100 and 1,000 pages.
These are compatibility checks, with one build per combination and no warmup.
Their temporary results never appear on the dashboard.

A missing result, wrong installed version, build failure, incomplete output,
large HTML count change or newly failing feature check blocks automatic merge.
Existing feature warnings are compared by name within each workload and size.
Only the tested PR commit can merge automatically. A failed PR remains open
with a link to the run. For transient failures, rerun the failed jobs on the
original run. Closing a PR skips that version in future scans.

The regular Sunday benchmark uses the merged pins and publishes results after
a successful run. To inspect updates locally without editing files, run
`python3 scripts/ssg_updates.py`. Run the offline tests with
`python3 -m unittest discover -s scripts -p test_ssg_updates.py`.

### Tracking hwaro's own changes

The cross-SSG comparison pins hwaro to a release, like everything else — the
benchmark is maintained by hwaro's author, and letting hwaro alone track
unreleased HEAD would put its thumb on the scale. But "did this month's commits
make hwaro faster?" is the question this repo exists to answer, and that needs
a build from `main`.

So it gets its own row rather than redefining the release one. `hwaro-main` is
hwaro built from its main branch, using the *same* `docker/Dockerfile.hwaro` —
same Crystal image, same build flags — with only the source ref changed:

```bash
# Both in one run, so they share the same host conditions
./scripts/benchmark.sh -s hwaro,hwaro-main -n minimal,blog,heavy
make benchmark-hwaro-main
```

The run resolves `main` to its current commit so a cached image layer can't
serve a stale build, and `versions.json` records the commit each row was built
from. `hwaro-main` is opt-in — it is in no default SSG set and no published
run. Point it at another branch with `HWARO_MAIN_REF=my-branch`.
Details in [METHODOLOGY.md](METHODOLOGY.md#variant-builds-hwaro-main).

### Example Configurations

```bash
# Test with large page counts
PAGE_COUNTS="1000 5000 10000" make benchmark

# Run all three scenarios
SCENARIOS="minimal blog heavy" make benchmark

# Test only Rust-based SSGs
SSGS="zola blades hwaro" make benchmark

# More iterations for statistical accuracy
ITERATIONS=10 make benchmark

# Local testing without Docker
USE_DOCKER=false make benchmark
```

## Project Structure

```
ssg-benchmark/
├── docker/                    # Dockerfiles for each SSG
│   └── versions.env           # Pinned SSG versions (single source of truth)
├── scripts/                   # Benchmark scripts
│   ├── benchmark.sh           # Main benchmark runner (v2 methodology)
│   ├── generate-content.sh    # Deterministic content generator (seeded corpus)
│   ├── verify-output.py       # Asserts each scenario's features reached the HTML
│   ├── compare-runs.py        # Delta table between the two most recent runs
│   ├── generate-site.sh       # Dashboard data.json generator
│   └── report.sh              # Report generator
├── sites/                     # Base site templates (minimal scenario)
│   ├── hugo/ zola/ jekyll/ hwaro/ ...
├── scenarios/                 # Scenario overlays (copied over the base)
│   ├── blog/<ssg>/            # tags + pagination + feed + syntax highlighting
│   └── heavy/<ssg>/           # blog + sidebar/breadcrumbs/prev-next templates
├── .corpus/                   # Cached deterministic markdown bodies (gitignored)
├── results/                   # Benchmark results (timestamped)
│   └── YYYYMMDD_HHMMSS/
│       ├── results.csv        # per-iteration data
│       ├── summary.md         # medians, parity, feature verification, incidents
│       ├── config.json        # run settings + corpus digest for reproducibility
│       ├── versions.json      # pinned vs. measured SSG versions
│       ├── parity.json        # machine-readable output-parity verdict
│       └── verify_*.json      # per-SSG scenario feature checks
├── METHODOLOGY.md             # Measurement methodology & known deviations
├── docker-compose.yml
├── Makefile
└── README.md
```

## Results Format

### CSV Output (`results.csv`)

```csv
ssg,scenario,page_count,iteration,build_time_ms,peak_memory_kb,output_files,status,post_files
hugo,blog,100,1,85,37812,123,success,100
zola,blog,100,1,66,23244,124,success,100
...
```

`status` is `success`, `failed`, `undercount` (fewer post pages rendered than
the corpus contained) or `oom` (killed at the memory limit).

### Summary Report (`summary.md`)

The benchmark generates a markdown summary with:
- The toolchain versions actually measured
- Median/min/max build times per scenario
- Peak memory statistics
- Output HTML counts and the cross-SSG parity check
- Scenario feature verification (did every SSG really do the work?)
- Resource-limit incidents (OOM kills, builds near the memory cap)

Each run directory also contains `config.json` with every knob used for the
run (seed, corpus digest, iterations, effective Docker limits, host info) for
reproducibility. See [METHODOLOGY.md](METHODOLOGY.md) for what each guard does
and why.

## Adding a New SSG

1. Create a Dockerfile in `docker/Dockerfile.<ssg-name>`
2. Create a site template in `sites/<ssg-name>/`
3. Add a front-matter emitter in `scripts/generate-content.sh` (bodies come
   from the shared corpus — do not generate your own)
4. Add the build command and output directory in `scripts/benchmark.sh`
5. To support `blog`/`heavy`, add overlays under `scenarios/{blog,heavy}/<ssg>/`
   and add the SSG to the support matrix in `scripts/benchmark.sh`
6. Run a small benchmark and check the output parity section in `summary.md` —
   the HTML count must line up with the other SSGs

## Interpreting Results

- **Build Time**: Lower is better. Measures total time to generate static files.
- **Memory Usage**: Lower is better. Peak memory during build process.
- **Scaling**: How build time increases with page count shows algorithmic efficiency.

### What to Look For

- Linear vs exponential growth in build time
- Memory spikes with large sites
- Consistent vs variable performance across iterations

## Contributing

Contributions or issues welcome for ideas!

### Ideas for Contribution

- Add more SSGs (11ty, Pelican, Gatsby, Next.js static, etc.)
- Improve measurement accuracy
- Add more metrics (incremental build time, watch mode performance)
- Visualization/charting of results
- CI/CD integration for automated benchmarking

## License

See [LICENSE](LICENSE) file.

## Related Projects

- [hwaro](https://github.com/hahwul/hwaro) - The SSG this benchmark aims to improve
- [Hugo](https://gohugo.io/)
- [Zola](https://www.getzola.org/)
- [Jekyll](https://jekyllrb.com/)
- [Blades](https://github.com/grego/blades)
