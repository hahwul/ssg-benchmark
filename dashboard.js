const main = document.querySelector('#dashboard')
const dialog = document.querySelector('dialog')
const tip = document.querySelector('#tip')
const results = document.querySelector('#results')
const repo = 'https://github.com/hahwul/ssg-benchmark'
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const icon = (name) =>
  `<svg class="icon ${['chevron-down', 'arrow-up-right'].includes(name) ? 'small' : ''}" aria-hidden="true"><use href="#icon-${name}"/></svg>`
const fmt = (n) => (Number.isFinite(n) ? n.toLocaleString('en-US') : 'N/A')
const cap = (s) => esc(s.charAt(0).toUpperCase() + s.slice(1))
const unique = (list) => [...new Set(list)]
const sizes = (items) => unique(items.map((x) => x.page_count)).sort((a, b) => a - b)
const date = (r, year = true) =>
  new Date(r.date + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: year ? 'numeric' : undefined,
  })
const env = (r) =>
  esc(r.host) +
  (r.cpus ? ' · ' + esc(r.cpus) + ' CPUs' : '') +
  (r.memory ? ' · ' + esc(r.memory.toUpperCase().replace(/^(\d+)G$/, '$1 GiB')) : '')
// Keep local measurements out of the public time series, even on Linux.
const fromActions = (r) => r.source === 'github-actions'
const profile = (r) => [r.source, r.host, r.cpus, r.memory, r.methodology].join('|')
const hostLabel = (r) =>
  (fromActions(r) ? 'Actions · ' : r.source === 'local' ? 'Local · ' : '') + esc(r.host)
const sameSeries = (r, other) => profile(r) === profile(other)
const reference = (r) =>
  fromActions(r) &&
  r.parity_ok === true &&
  r.host === 'Linux x86_64' &&
  String(r.cpus) === '2' &&
  r.memory === '5g' &&
  r.methodology === 2
const parity = (r) =>
  r.parity_ok == null
    ? 'HTML count parity unverified'
    : r.parity_ok
      ? 'HTML count parity passed'
      : 'HTML count parity failed'
const definitions = {
  minimal: 'Markdown to HTML without feeds, pagination or highlighting.',
  blog: 'Tags, pagination, feed and syntax highlighting.',
  heavy: 'Blog with sidebars, breadcrumbs and post navigation.',
  legacy: 'Legacy measurements include container overhead and use different workloads.',
}
const state = { sc: 'minimal', tool: 'hwaro', metric: 'time' }
let runs, run, rows, timeline, scenarios

// Use the measured version for this run. Hexo and Gatsby report CLI versions.
function version(r, k) {
  const raw = r.versions?.[k]
  if (!raw || raw === 'unknown') return 'Unrecorded'
  const label = raw.replace(/-[a-f0-9]{40}\b/i, '').match(/\d+\.\d+\.\d+(?:-[\w.-]+)?/)
  return label ? (/cli/i.test(raw) ? 'CLI ' : '') + 'v' + label[0] : esc(raw)
}
function ver(r, k) {
  return `<span class="ver" title="${esc(r.versions?.[k] || 'Version not recorded')}">${version(r, k)}</span>`
}
const ms = (x) => x.median_time_ms ?? x.avg_time_ms
const memory = (x) => x.peak_memory_kb / 1024
const throughput = (x) => (ms(x) > 0 ? (1000 * x.page_count) / ms(x) : null)
const rate = (x) => {
  const n = throughput(x)
  return n == null ? 'N/A' : fmt(n < 100 ? +n.toFixed(1) : Math.round(n))
}
const metrics = {
  time: { value: ms, format: (x) => fmt(ms(x)), unit: 'ms', label: 'Median build time', column: 'Median' },
  throughput: {
    value: throughput,
    format: rate,
    unit: 'pages/s',
    label: 'Throughput',
    column: 'Pages/s',
    descending: true,
  },
  memory: {
    value: memory,
    format: (x) => memory(x).toFixed(1),
    unit: 'MiB',
    label: 'Peak memory',
    column: 'Peak',
  },
}
const value = (x) => metrics[state.metric].value(x)
const unit = () => metrics[state.metric].unit
const metric = () => metrics[state.metric].label
const num = (x) => metrics[state.metric].format(x)
const direction = () => (metrics[state.metric].descending ? '↓' : '↑')
const rankValue = (x) =>
  !x || value(x) == null ? Infinity : metrics[state.metric].descending ? -value(x) : value(x)
const reading = (x) => `${num(x)} <small>${unit()}</small>`
const matches = (x, sc = state.sc, pc = state.pc) => x.scenario === sc && x.page_count === pc
const get = (r, k, sc, pc) => r.results.find((x) => x.ssg === k && matches(x, sc, pc))
const historyFor = (k) => timeline.filter((r) => get(r, k))
const measured = (r) => r.results.some((x) => matches(x))
const runLabel = (r) =>
  runs.some((other) => other !== r && other.date === r.date && other.host === r.host)
    ? date(r) + ' · ' + esc(r.id.split('_')[1])
    : date(r)

// Compare the same input size and tool within a single run.
function overhead(r, x) {
  if (x.scenario === 'minimal') return null
  const base = get(r, x.ssg, 'minimal', x.page_count)
  return base && ms(base) > 0 && ms(x) > 0 ? ((ms(x) - ms(base)) * 100) / ms(base) : null
}
function delta(r, x) {
  const n = overhead(r, x)
  if (n == null) return 'N/A'
  const rounded = +n.toFixed(1)
  return (rounded > 0 ? '+' : '') + rounded.toFixed(1) + '%'
}

const checkKey = (x) => [x.ssg, x.scenario, x.page_count].join('_')
const failures = (r, x) => r.verification?.[checkKey(x)]
function checkLabel(r, x) {
  const failed = failures(r, x)
  if (!failed) return 'Unrecorded'
  return failed.length ? failed.map((name) => esc(name.replaceAll('_', ' '))).join(', ') : 'Passed'
}
function flag(r, x) {
  return failures(r, x)?.length
    ? `<sup class="warn" title="Flagged checks · ${checkLabel(r, x)}">*</sup>`
    : ''
}
function report(r, x) {
  const failed = failures(r, x)
  if (!failed) return '<span class="na">Unrecorded</span>'
  const href =
    repo +
    '/blob/main/results/' +
    encodeURIComponent(r.id) +
    '/verify_' +
    encodeURIComponent(checkKey(x)) +
    '.json'
  return `<a class="report ${failed.length ? 'warn' : ''}" href="${href}" target="_blank" rel="noopener">${checkLabel(r, x)} ${icon('arrow-up-right')}</a>`
}

// Linear positions represent run order, not elapsed calendar time.
function hint(r, x) {
  return `${cap(x.ssg)} ${version(r, x.ssg)} · ${date(r)}
${cap(x.scenario)} · ${fmt(x.page_count)} pages
${fmt(ms(x))} ms · ${rate(x)} pages/s · ${memory(x).toFixed(1)} MiB${overhead(r, x) == null ? '' : '\nBuild time vs Minimal ' + delta(r, x)}
${failures(r, x)?.length ? 'Flagged' : 'Feature checks'} · ${checkLabel(r, x)}
${env(r)} · ${parity(r)}`
}
const tipAttr = (text) => `data-tip="${text}" aria-label="${text}"`
const details = (k, sc = state.sc, pc = state.pc, id = run.id) =>
  `data-details="${esc(k)}" data-sc="${esc(sc)}" data-pc="${pc}" data-id="${esc(id)}"`

function select(key, label, items, current, symbol = '') {
  return `<label class="select">${symbol ? icon(symbol) : ''}
    <select aria-label="${label}" data-key="${key}">${items
      .map(
        ([val, text]) => `<option value="${esc(val)}" ${val === current ? 'selected' : ''}>${text}</option>`,
      )
      .join('')}</select>${icon('chevron-down')}</label>`
}
function tabs(key, items) {
  return `<div class="tabs">${items
    .map(
      ([val, text]) =>
        `<button data-key="${key}" data-val="${esc(val)}" aria-pressed="${state[key] === val}" title="${esc(definitions[val] || text)}">${text}</button>`,
    )
    .join('')}</div>`
}
function controls() {
  document.querySelector('#measurement-source').textContent = fromActions(run)
    ? 'Measured on a GitHub Actions runner. Hardware can vary between runs.'
    : run.source === 'local'
      ? 'Measured locally. Local results are separate from GitHub Actions runs.'
      : 'The measurement source was not recorded for this run.'
  const available = runs.filter((r) => r.results.some((x) => x.scenario === state.sc))
  const hosts = [...new Map(available.map((r) => [profile(r), r])).values()]
  const options = hosts.map((r) => {
    const duplicate = hosts.some((other) => other !== r && hostLabel(other) === hostLabel(r))
    return [profile(r), hostLabel(r) + (duplicate ? ' · ' + esc(r.cpus) + ' CPU / ' + esc(r.memory) : '')]
  })
  const cohort = available.filter((r) => sameSeries(r, run))
  const dates = cohort.filter(measured).reverse()
  const counts = sizes(cohort.flatMap((r) => r.results.filter((x) => x.scenario === state.sc)))
  document.querySelector('#runControls').innerHTML =
    select('host', 'Host', options, profile(run), 'cpu') +
    select(
      'id',
      'Run date',
      dates.map((r) => [r.id, runLabel(r)]),
      run.id,
      'calendar-event',
    ) +
    select(
      'pc',
      'Pages',
      counts.map((n) => [n, fmt(n) + ' pages']),
      state.pc,
    )
  return `<div class="row filters">
    <div id="scenarioControls">${tabs(
      'sc',
      scenarios.map((s) => [s, cap(s)]),
    )}</div>
    ${tabs('metric', [
      ['time', 'Build time'],
      ['throughput', 'Throughput'],
      ['memory', 'Memory'],
    ])}</div>`
}

function chart(rs, k, sc = state.sc, pc = state.pc) {
  const series = rs.map((r) => get(r, k, sc, pc))
  const range = state.metric === 'time' && series.every((x) => x.max_time_ms != null && x.min_time_ms != null)
  const max = Math.max(1, ...series.map((x) => (range ? x.max_time_ms : value(x))))
  const factor = 10 ** Math.floor(Math.log10(max / 4))
  const step = Math.ceil(max / (4 * factor)) * factor
  const x = (i) => (rs.length === 1 ? 50 : (i * 100) / (rs.length - 1))
  const y = (v) => 100 - (v * 25) / step
  const skip = Math.max(1, Math.ceil((rs.length - 1) / (innerWidth < 680 ? 3 : 6)))
  const axis = Array.from(
    { length: 5 },
    (_, i) => `<div class="gridline" style="bottom:${25 * i}%"><span>${fmt(step * i)}</span></div>`,
  ).join('')
  const labels = rs
    .map((r, i) =>
      (rs.length - 1 - i) % skip === 0 || (i === 0 && (rs.length - 1) % skip > skip / 2)
        ? `<span class="tick" style="left:${x(i)}%">${date(r, false)}</span>`
        : '',
    )
    .join('')
  const guides = rs
    .map((r, i) =>
      i && version(r, k) !== version(rs[i - 1], k)
        ? `<span class="release" style="left:${(x(i) + x(i - 1)) / 2}%"></span>`
        : '',
    )
    .join('')
  const envelope = range
    ? [
        ...series.map((v, i) => x(i) + ',' + y(v.max_time_ms)),
        ...series.map((v, i) => x(i) + ',' + y(v.min_time_ms)).reverse(),
      ].join(' ')
    : ''
  const path = series.map((v, i) => x(i) + ',' + y(value(v))).join(' ')
  const points = series
    .map((v, i) => {
      const text =
        hint(rs[i], v) + (range ? '\nRange ' + fmt(v.min_time_ms) + ' to ' + fmt(v.max_time_ms) + ' ms' : '')
      return `<button class="point" style="left:${x(i)}%;top:${y(value(v))}%" ${tipAttr(text)}></button>`
    })
    .join('')
  return `<div class="plot" role="group" aria-label="${metric()} by run in ${unit()}">
    <span class="unit">${unit()}</span>${axis}${labels}${guides}
    <div class="series"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${range ? `<polygon points="${envelope}" fill="currentColor" opacity=".13"/>` : ''}
        <polyline points="${path}" fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-width="2.2"/>
    </svg>${points}</div></div>`
}
// Each sparkline covers this generator's runs on the selected host.
function trend(k) {
  const rs = historyFor(k)
  const values = rs.map((r) => value(get(r, k)))
  const lo = Math.min(...values)
  const span = Math.max(...values) - lo
  const px = (i) => (rs.length === 1 ? 40 : (i * 80) / (rs.length - 1))
  const py = (v) => (span ? 22 - ((v - lo) * 19) / span : 12)
  const points = values.map((v, i) => px(i) + ',' + py(v)).join(' ')
  return `<svg class="trend" viewBox="0 0 80 25" aria-label="Trend for ${cap(k)}">
    <polyline points="${points}" stroke="currentColor" stroke-width="1.6" fill="none"/>
    <circle cx="${px(values.length - 1)}" cy="${py(values.at(-1))}" r="2.5" fill="currentColor"/>
    ${rs.map((r, i) => `<rect x="${px(i) - 40 / rs.length}" y="0" width="${80 / rs.length + 1}" height="25" fill="transparent" ${tipAttr(hint(r, get(r, k)))}/>`).join('')}
  </svg>`
}

function signalBoard() {
  const list = rows
    .map(
      (
        x,
      ) => `<button class="line" data-key="tool" data-val="${esc(x.ssg)}" aria-pressed="${state.tool === x.ssg}">
    <span class="pos">${String(1 + rows.filter((item) => rankValue(item) < rankValue(x)).length).padStart(2, '0')}</span><span class="name">${cap(x.ssg)}${flag(run, x)} ${ver(run, x.ssg)}</span>
    ${trend(x.ssg)}<strong>${state.metric === 'throughput' ? num(x) : reading(x)}</strong></button>`,
    )
    .join('')
  return `<aside id="leaderboard-list">
    <div class="row"><h2>All generators</h2><span class="note">${rows.length} measured</span></div>
    <div class="line caption"><span>#</span><span>Generator</span><span>History</span><span>${metrics[state.metric].column} ${direction()}</span></div>
    ${list}</aside>`
}

// Within-run extremes and the range of run medians answer different questions.
// The CSV archive records individual extremes for time only.
function buildRanges(x, rs) {
  if (state.metric !== 'time' || !Number.isFinite(x.min_time_ms) || !Number.isFinite(x.max_time_ms)) return ''
  const recorded = run.versions?.[x.ssg]
  const builds = x.iterations ? ' · ' + fmt(x.iterations) + (x.iterations === 1 ? ' build' : ' builds') : ''
  const medians =
    recorded && recorded !== 'unknown' && run.parity_ok === true
      ? rs
          .filter((r) => r.parity_ok === true && r.versions?.[x.ssg] === recorded)
          .map((r) => ms(get(r, x.ssg)))
      : []
  const range = (min, max) => (min === max ? fmt(min) + ' ms' : fmt(min) + '–' + fmt(max) + ' ms')
  return `<dl class="ranges">
    <div><dt>This run${builds}</dt><dd>${range(x.min_time_ms, x.max_time_ms)}</dd></div>
    ${
      medians.length > 1
        ? `<div><dt>${version(run, x.ssg)} · ${medians.length} medians</dt>
      <dd>${range(Math.min(...medians), Math.max(...medians))}</dd></div>`
        : ''
    }
  </dl>`
}

function trace() {
  const k = state.tool,
    x = get(run, k),
    rs = historyFor(k)
  const releases = []
  rs.forEach((r, i) => {
    const label = version(r, k)
    if (label !== releases.at(-1)?.label) releases.push({ label, i })
  })
  const bands = releases
    .map(({ label, i }, j) => {
      const end = (releases[j + 1]?.i ?? rs.length) - 1
      const width = end - i + 1 - (i === 0 ? 0.5 : 0) - (end === rs.length - 1 ? 0.5 : 0)
      const period = end === i ? date(rs[i]) : date(rs[i]) + ' to ' + date(rs[end])
      return `<button style="flex:${width || 1}" ${tipAttr(label + ' · ' + period)}><span>${label}</span></button>`
    })
    .join('')
  return `<section id="trace">
        <div class="row"><h2>${cap(k)} ${ver(run, k)}</h2><button class="note" ${details(k)}>Run history ${icon('arrow-up-right')}</button></div>
        <div class="current"><strong>${reading(x)}</strong><span>${metric()}<br>${date(run)}</span>
          ${buildRanges(x, rs)}</div>
        <div class="bands" id="trendChart">${bands}</div>
        ${chart(rs, k)}
        <div class="row note"><span>${rs.length} ${rs.length === 1 ? 'run' : 'runs'} · ${esc(run.host)}</span>
          ${state.metric === 'time' ? '<span class="range-key">Min to max</span>' : ''}</div>
      </section>`
}

// Both comparisons use a single run. Missing measurements stay empty.
function comparison(r, columns, bySize = false) {
  const cell = (k, col) => (bySize ? get(r, k, state.sc, col) : get(r, k, col))
  const keys = unique(r.results.map((x) => x.ssg)).filter((k) => columns.some((col) => cell(k, col)))
  const sortBy = bySize ? columns.at(-1) : state.sc
  const sortedValue = (k) => rankValue(cell(k, sortBy))
  keys.sort((a, b) => sortedValue(a) - sortedValue(b))
  const maxima = columns.map((col) =>
    Math.max(
      1,
      ...keys
        .map((k) => cell(k, col))
        .filter(Boolean)
        .map(value),
    ),
  )
  const titles = columns
    .map((col) =>
      bySize
        ? `<span class="count">${fmt(col)} pages</span>`
        : `<button data-key="sc" data-val="${esc(col)}" aria-pressed="${col === state.sc}">${cap(col)} ${col === state.sc ? direction() : ''}</button>`,
    )
    .join('')
  const body = keys
    .map(
      (k) => `<div class="workrow" data-current="${k === state.tool}">
    <span class="name">${cap(k)} ${ver(r, k)}</span>
    ${columns
      .map((col, j) => {
        const x = cell(k, col)
        if (!x || value(x) == null) return '<span class="na" aria-label="Not measured">N/A</span>'
        const max = bySize ? Math.max(...maxima) : maxima[j]
        const cost = !bySize && state.metric === 'time' && overhead(r, x) != null
        return `<button ${details(k, x.scenario, x.page_count, r.id)} ${tipAttr(hint(r, x))}>
        <span><i style="width:${(100 * value(x)) / max}%"></i></span>
        <b>${flag(r, x)}${num(x)}${cost ? '<small>' + delta(r, x) + '</small>' : ''}</b></button>`
      })
      .join('')}</div>`,
    )
    .join('')
  return `<div style="--cols:${columns.length}">
    <div class="workrow caption"><span>Generator</span>${titles}</div>${body}</div>`
}

function featureChecks(columns) {
  const cells = run.results.filter((x) => x.page_count === state.pc)
  const recorded = cells.filter((x) => failures(run, x))
  if (!recorded.length) return '<p class="note">Feature checks were not recorded for this run.</p>'
  const flagged = recorded.filter((x) => failures(run, x).length)
  const missing = cells.length - recorded.length
  const keys = unique(cells.map((x) => x.ssg)).sort((a, b) => rankValue(get(run, a)) - rankValue(get(run, b)))
  return `<details class="checks" ${state.checksOpen ? 'open' : ''}>
    <summary>Feature checks <span class="note">${recorded.length - flagged.length}/${recorded.length} passed${flagged.length ? ' · <span class="warn">* ' + flagged.length + ' flagged</span>' : ''}${missing ? ' · ' + missing + ' unrecorded' : ''}</span></summary>
    <p class="note">Each link opens the output report for ${fmt(state.pc)} input pages. Flagged cells list the checks that did not pass.${state.pc === 10 && flagged.some((x) => failures(run, x).includes('pagination')) ? ' Even at 10 inputs, the pagination check expects at least two pagination pages.' : ''}</p>
    <div style="--cols:${columns.length}">
      <div class="workrow caption"><span>Generator</span>${columns.map((sc) => `<span>${cap(sc)}</span>`).join('')}</div>
      ${keys
        .map(
          (k) => `<div class="workrow"><span class="name">${cap(k)} ${ver(run, k)}</span>
        ${columns
          .map((sc) => {
            const x = get(run, k, sc)
            return x ? report(run, x) : '<span class="na">N/A</span>'
          })
          .join('')}</div>`,
        )
        .join('')}
    </div>
  </details>`
}

function comparisons() {
  // Some hosts benchmark only one site size. Identify the multi-size run
  // separately instead of combining measurements across machines.
  const counts = (r) => sizes(r.results.filter((x) => x.scenario === state.sc))
  const multi = runs.filter((r) => counts(r).length > 1).reverse()
  const scale =
    multi.find((r) => r.id === state.scale) ||
    multi.find((r) => r === run) ||
    multi.find(reference) ||
    multi[0]
  const columns = scenarios.filter((sc) => run.results.some((x) => matches(x, sc)))
  return `<section class="workloads" id="triptychPanel">
    <div class="row"><h2>All workloads</h2><span class="note">${metric()} · ${unit()}</span></div>
    <div id="scenarioTriptych">${comparison(run, columns)}</div>
    <p class="note">${state.metric === 'time' && columns.includes('minimal') && columns.length > 1 ? 'Percentages show the change in build time from Minimal for the same generator. ' : ''}Bars scale independently by column.</p>
    ${featureChecks(columns)}</section>
    ${
      scale
        ? `<details class="scaling" ${state.expanded ? 'open' : ''}><summary>Page scaling</summary>
      <div class="row"><span class="note">${cap(state.sc)} · ${metric()} · ${unit()} · ${parity(scale)}</span>
      ${select(
        'scale',
        'Multi-size run',
        multi.map((r) => [r.id, runLabel(r) + ' · ' + hostLabel(r)]),
        scale.id,
        'calendar-event',
      )}</div>
      <div id="scalingChart" class="scalegrid">${comparison(scale, counts(scale), true)}</div>
    </details>`
        : ''
    }`
}

function render() {
  tip.hidden = true
  rows = run.results.filter((x) => matches(x)).sort((a, b) => rankValue(a) - rankValue(b))
  timeline = runs.slice(0, runs.indexOf(run) + 1).filter((r) => sameSeries(r, run))
  if (!get(run, state.tool)) state.tool = rows[0].ssg
  const flagged = rows.filter((x) => failures(run, x)?.length).length
  const iterations = unique(rows.map((x) => x.iterations)).filter(Boolean)
  const count = iterations.length === 1 ? `<span>${fmt(iterations[0])} cold builds</span>` : ''
  main.innerHTML =
    controls() +
    `
    <div class="console">${signalBoard()}${trace()}</div>
    <div class="meta"><span>${env(run)}</span>${count}
      <span class="${run.parity_ok === false ? 'warn' : ''}">${parity(run)}</span>
      ${flagged ? `<span class="warn">* Feature checks flagged for ${flagged} of ${rows.length} generators</span>` : ''}</div>
    <p id="scenarioNote" class="note">${esc(definitions[state.sc] || '')}${state.metric === 'throughput' ? ' Throughput uses input pages divided by median build time in seconds. Higher is faster.' : ''}</p>
    ${comparisons()}`
  const source = document.querySelector('#source')
  source.href = repo + '/tree/main/results/' + encodeURIComponent(run.id)
  source.innerHTML = 'Run ' + esc(run.id) + ' ' + icon('arrow-up-right')
}

function update(el) {
  const key = el.dataset.key
  const val = el.dataset.val ?? el.value
  const inComparison = el.closest('#scenarioTriptych')
  state.checksOpen = !!document.querySelector('.checks[open]')
  state.expanded = !!document.querySelector('.scaling[open]')
  if (key === 'id') run = runs.find((r) => r.id === val)
  else if (key !== 'host') state[key] = key === 'pc' ? Number(val) : val
  if (['host', 'sc', 'pc'].includes(key)) {
    const host = key === 'host' ? val : profile(run)
    const candidates = runs.filter((r) => r.results.some((x) => x.scenario === state.sc))
    const cohort = candidates.filter((r) => profile(r) === host)
    const available = cohort.length ? cohort : candidates
    if (!available.includes(run) || !measured(run)) {
      run = available.filter(measured).at(-1) || available.at(-1)
      if (!measured(run)) state.pc = Math.max(...sizes(run.results.filter((x) => x.scenario === state.sc)))
    }
    state.scale = null
  }
  if (key === 'id') state.scale = null
  render()
  const scope = inComparison ? document.querySelector('#scenarioTriptych') : document
  const target = [...scope.querySelectorAll('[data-key]')].find(
    (item) => item.dataset.key === key && (item.tagName === 'SELECT' || item.dataset.val === val),
  )
  target?.focus({ preventScroll: true })
  if (key === 'tool' && innerWidth <= 900)
    document.querySelector('#trace').scrollIntoView({ block: 'nearest' })
}

// The raw table defaults to the current selection. Its archive includes
// every site size and host for the current scenario, with per-run versions.
function showResults(selection) {
  const history = !!selection
  const { details: k, sc, pc, id } = selection || state
  const selected = history ? runs.find((r) => r.id === id) : run
  const rs = history
    ? runs.slice(0, runs.indexOf(selected) + 1).filter((r) => sameSeries(r, selected) && get(r, k, sc, +pc))
    : [run]
  const heading = history ? cap(k) + ' history' : 'Results'
  dialog.innerHTML = `<div class="dialog-head"><div class="row"><h2 id="dialog-title">${heading}</h2>
    <button data-close aria-label="Close">${icon('x')}</button></div>
    <div class="row table-actions"><p id="context"></p>${history ? '' : '<label><input type="checkbox"> All runs and page counts</label>'}</div></div>
    ${history ? chart(rs, k, sc, +pc) : ''}<div class="scroll"><table id="resultsTable"></table></div>
    <p>CLI indicates the command-line version. Build conditions can vary between runs. <a href="data.json" download>Download JSON</a></p>`
  const columns = [
    ['Run', (r, x) => r.id, (r, x) => esc(r.id)],
    ['Generator', (r, x) => x.ssg, (r, x) => cap(x.ssg)],
    ['Version', (r, x) => version(r, x.ssg), (r, x) => ver(r, x.ssg)],
    ['Host', (r) => hostLabel(r), (r) => hostLabel(r)],
    ['Pages', (r, x) => x.page_count],
    ['Median (ms)', (r, x) => ms(x)],
    ['Pages/s', (r, x) => throughput(x), (r, x) => rate(x)],
    ...(sc === 'minimal' ? [] : [['Time vs Minimal', overhead, delta]]),
    ['Min (ms)', (r, x) => x.min_time_ms],
    ['Max (ms)', (r, x) => x.max_time_ms],
    ['Peak (MiB)', (r, x) => memory(x), (r, x) => memory(x).toFixed(1)],
    ['HTML', (r, x) => x.output_files],
    ['Feature checks', checkLabel, report],
    ['Parity', (r) => parity(r), (r) => parity(r)],
  ]
  const table = dialog.querySelector('table')
  const all = dialog.querySelector('input')
  const sortLabel = { time: 'Median (ms)', throughput: 'Pages/s', memory: 'Peak (MiB)' }
  let sort = history ? 0 : columns.findIndex(([label]) => label === sortLabel[state.metric])
  let asc = !history && !metrics[state.metric].descending
  function draw() {
    const records = (all?.checked ? runs : rs).flatMap((r) =>
      r.results
        .filter(
          (x) => x.scenario === sc && (all?.checked || x.page_count === +pc) && (!history || x.ssg === k),
        )
        .map((x) => [r, x]),
    )
    const key = columns[sort][1]
    records.sort((a, b) => {
      const av = key(...a),
        bv = key(...b)
      if (av == null || bv == null) return Number(av == null) - Number(bv == null)
      return (
        (asc ? 1 : -1) * (typeof av === 'string' ? av.localeCompare(bv, 'en', { numeric: true }) : av - bv)
      )
    })
    dialog.querySelector('#context').textContent =
      cap(sc) +
      ' · ' +
      (all?.checked ? fmt(records.length) + ' measurements' : fmt(+pc) + ' pages · ' + selected.host)
    table.innerHTML = `<thead><tr>${columns
      .map(
        ([label], i) =>
          `<th aria-sort="${sort !== i ? 'none' : asc ? 'ascending' : 'descending'}"><button data-sort="${i}">${label}${sort === i ? (asc ? ' ↑' : ' ↓') : ''}</button></th>`,
      )
      .join('')}</tr></thead>
      <tbody>${records
        .map(
          ([r, x]) =>
            `<tr class="${r.parity_ok === false ? 'warn' : ''}">${columns
              .map(([, key, format]) => `<td>${format ? format(r, x) : fmt(key(r, x))}</td>`)
              .join('')}</tr>`,
        )
        .join('')}</tbody>`
    table.parentElement.scrollTop = 0
  }
  table.onclick = (e) => {
    const btn = e.target.closest('[data-sort]')
    if (!btn) return
    const i = +btn.dataset.sort
    asc = i === sort ? !asc : true
    sort = i
    draw()
    table.querySelector('[data-sort="' + i + '"]').focus({ preventScroll: true })
  }
  all?.addEventListener('change', draw)
  draw()
  dialog.showModal()
  dialog.scrollTop = 0
}

results.addEventListener('click', () => showResults())
document.addEventListener('change', (e) => {
  if (e.target.matches('select[data-key]')) update(e.target)
})
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if (!btn) return
  if (btn.dataset.key) update(btn)
  else if (btn.dataset.details) showResults(btn.dataset)
  else if (btn.hasAttribute('data-close')) dialog.close()
  else if (btn.dataset.tip) tooltip(btn)
})
function tooltip(el) {
  if (!el) {
    tip.hidden = true
    return
  }
  const parent = dialog.open ? dialog : document.body
  if (tip.parentElement !== parent) parent.append(tip)
  tip.innerText = el.dataset.tip
  tip.hidden = false
  const rect = el.getBoundingClientRect()
  tip.style.left =
    Math.max(
      6,
      Math.min(innerWidth - tip.offsetWidth - 6, rect.left + rect.width / 2 - tip.offsetWidth / 2),
    ) + 'px'
  tip.style.top =
    (rect.top > tip.offsetHeight + 10 ? rect.top - tip.offsetHeight - 9 : rect.bottom + 9) + 'px'
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') tooltip(null)
})
document.addEventListener('pointerover', (e) => tooltip(e.target.closest('[data-tip]')))
document.addEventListener('pointerdown', (e) => tooltip(e.target.closest('[data-tip]')))
document.addEventListener('focusin', (e) => tooltip(e.target.closest('[data-tip]')))
document.addEventListener('pointerout', (e) => {
  if (!e.relatedTarget) tooltip(null)
})
document.addEventListener('scroll', () => tooltip(null), true)
dialog.addEventListener('close', () => {
  document.body.append(tip)
  tooltip(null)
})

async function init() {
  try {
    const response = await fetch('data.json')
    if (!response.ok) throw Error('HTTP ' + response.status)
    const data = await response.json()
    runs = data.runs.filter((r) => r.results.length)
    if (!runs.length) {
      main.textContent = 'No successful benchmark measurements yet.'
      return
    }
    for (const r of runs) {
      r.host ||= 'Unknown host'
      for (const x of r.results) x.scenario ||= 'legacy'
    }
    const found = unique(runs.flatMap((r) => r.results.map((x) => x.scenario)))
    scenarios = unique([...Object.keys(definitions), ...found]).filter((s) => found.includes(s))
    state.sc = scenarios[0]
    const available = runs.filter((r) => r.results.some((x) => x.scenario === state.sc))
    run = available.filter(reference).at(-1) || available.at(-1)
    state.pc = Math.max(...sizes(run.results.filter((x) => x.scenario === state.sc)))
    render()
    results.hidden = false
  } catch (error) {
    main.innerHTML = '<p role="alert">Could not load benchmark results. <a href="./">Try again</a></p>'
    console.error(error)
  }
}
init()
