+++
title = "Dashboard"
description = "Static Site Generator Build Performance Benchmark"
+++

<div class="row top">
  <div>
    <h1>Build performance</h1>
    <p id="measurement-source" aria-live="polite"></p>
  </div>
  <div class="group" id="runControls"></div>
</div>

<div id="dashboard">
  <p class="note" role="status">Loading benchmark results…</p>
  <noscript>Enable JavaScript to explore the charts or <a href="data.json">download the benchmark data</a>.</noscript>
</div>

<dialog aria-labelledby="dialog-title"></dialog>
<div id="tip" hidden></div>
<script type="module" src="dashboard.js"></script>
