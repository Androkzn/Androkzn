const $ = (s) => document.getElementById(s)
let mode = 'recovery',
  cutoff = 2000,
  request = 0,
  cancelRun,
  current
let runCount = 0,
  last = null,
  flashTimer
const seconds = (n) => (n / 1000).toFixed(2).replace(/0$/, '') + ' s'
const measuredOutage = (ms) => (ms === 0 ? 'no outage' : fmt(ms) + ' ms outage')
function impact(heading, body, business, metric) {
  $('userTitle').textContent = heading
  $('userImpact').textContent = body
  $('bizTitle').textContent = business
  $('bizImpact').textContent = metric
}
const titles = {
  recovery: 'Two proposed schedules, three attempts each',
  pressure: 'What stays queued during an outage?',
  waves: 'When do the retries arrive?'
}
const fmt = (n) => n.toLocaleString('en-US')
const percent = (n) => (n / 10).toFixed(1).replace(/\.0$/, '') + '%'
const tag = (cl, name) => '<span class="key ' + cl + '"><i></i>' + name + '</span>'
const legend = (a, b) => '<div class="legend">' + tag('short', a) + tag('long', b) + '</div>'
function chart(rows, waves = false) {
  const el = $('chart')
  if (!el) return
  const W = el.clientWidth,
    H = el.clientHeight,
    L = waves ? 44 : 40,
    R = W - 13,
    T = 15,
    B = H - 30
  const min = 0,
    max = waves ? 1000 : 2500
  const sx = (v) => L + ((v - min) / (max - min)) * (R - L),
    sy = (v) => B - ((B - T) * v) / 1000
  // The curves only change on a new run or resize. Dragging moves three marks.
  if (!waves && el.querySelector('svg') && el.dataset.size === W + 'x' + H) {
    el.querySelector('line').setAttribute('x1', sx(cutoff))
    el.querySelector('line').setAttribute('x2', sx(cutoff))
    el.querySelectorAll('circle').forEach((dot, i) => {
      dot.setAttribute('cx', sx(cutoff))
      dot.setAttribute('cy', sy(rows[i].times.filter((t) => t <= cutoff).length))
    })
    return
  }
  el.dataset.size = W + 'x' + H
  const colors = ['#5949bb', '#007563']
  let str =
    '<svg width="100%" height="100%" viewBox="0 0 ' +
    W +
    ' ' +
    H +
    '" aria-hidden="true" font-size="12" fill="#50616b">'
  for (const v of [0, 250, 500, 750, 1000]) {
    str +=
      '<path stroke="#dde5e8" d="M' +
      L +
      ' ' +
      sy(v) +
      'H' +
      R +
      '"/><text text-anchor="end" x="' +
      (L - 7) +
      '" y="' +
      (sy(v) + 4) +
      '">' +
      (waves ? fmt(v) : v / 10 + '%') +
      '</text>'
  }
  for (const v of waves ? [0, 250, 500, 750, 1000] : [0, 500, 1000, 1500, 2000, 2500]) {
    str +=
      '<text text-anchor="' +
      (v === max ? 'end' : 'middle') +
      '" x="' +
      (v === max ? W - 3 : sx(v)) +
      '" y="' +
      (H - 7) +
      '">' +
      (waves ? (v === 1000 ? '1 s' : v + ' ms') : v / 1000 + ' s') +
      '</text>'
  }
  if (!waves)
    str +=
      '<line stroke="#829299" stroke-dasharray="4 3" x1="' +
      sx(cutoff) +
      '" x2="' +
      sx(cutoff) +
      '" y1="' +
      T +
      '" y2="' +
      B +
      '"/>'
  rows.forEach((r, i) => {
    if (waves) {
      for (const [t, n] of r.bins) {
        str +=
          '<rect x="' +
          sx(t) +
          '" y="' +
          sy(n) +
          '" width="' +
          ((R - L) / 40 - 1) +
          '" height="' +
          (B - sy(n)) +
          '" fill="' +
          colors[i] +
          '" opacity="' +
          (i ? 0.9 : 0.72) +
          '"/>'
      }
    } else {
      let d = 'M' + L + ' ' + B
      r.times.forEach((t, j) => {
        d += 'H' + sx(t).toFixed(2) + 'V' + sy(j + 1).toFixed(2)
      })
      d += 'H' + R
      str +=
        '<path fill="none" stroke="' +
        colors[i] +
        '" stroke-linejoin="round" stroke-width="3.3" d="' +
        d +
        '"/>'
      str +=
        '<circle cx="' +
        sx(cutoff) +
        '" cy="' +
        sy(r.times.filter((t) => t <= cutoff).length) +
        '" r="5" fill="' +
        colors[i] +
        '" stroke="white" stroke-width="1.6"/>'
    }
  })
  el.innerHTML = str + '</svg>'
}
function readout(rows) {
  const [a, b] = rows.map((r) => r.times.filter((t) => t <= cutoff).length)
  $('when').textContent = seconds(cutoff)
  $('limit').setAttribute('aria-valuetext', seconds(cutoff))
  for (const btn of document.querySelectorAll('[data-time]'))
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.time) === cutoff))
  $('short').textContent = percent(a)
  $('long').textContent = percent(b)
  const diff = Math.abs(a - b)
  $('conclusion').textContent = diff
    ? (a > b ? 'Shorter' : 'Longer') +
      ' waits get ' +
      fmt(diff) +
      ' more sessions ready by ' +
      seconds(cutoff) +
      '.'
    : a === 0
    ? 'Neither schedule is ready in time. Try a longer visit or a shorter outage.'
    : 'Both schedules reach the same number of sessions in time.'
  const most = Math.max(a, b),
    least = Math.min(a, b)
  const lead = a > b ? 'Short waits' : 'Longer waits'
  const heading = diff
    ? fmt(diff) + ' more sessions ready by ' + seconds(cutoff)
    : 'Both schedules reach ' + percent(a) + ' by ' + seconds(cutoff)
  const body = diff
    ? lead +
      ' finish identification in ' +
      fmt(most) +
      ' of 1,000 simulated visits, compared with ' +
      fmt(least) +
      '. The guide still needs to appear before the user leaves.'
    : a === 0
    ? 'Neither schedule finishes identification before the user leaves. A late guide could miss the entire visit.'
    : 'The same number of simulated visits reach identification in time. Measure whether the guide actually appears before the screen closes.'
  impact(
    heading,
    body,
    'Do more users send an invitation?',
    'Compare invitations sent per eligible visit. Count visits in the host app so failed loads still count. Track time to first invitation and input latency alongside completion.'
  )
  if (current.ms === 2000 && most === 0)
    $('conclusion').textContent =
      'Both schedules start all three attempts during this outage. Try a shorter outage.'
  chart(rows)
}
function show(result, trigger, fallback) {
  const rows = result.rows
  current = result
  $('impact').hidden = false
  if (result.mode === 'recovery') {
    $('panel').innerHTML =
      '<div class="board"><div>' +
      legend('Short waits', 'Longer waits') +
      '<div id="chart"></div></div><div class="side"><label for="limit">Time on screen <output id="when"></output></label><input id="limit" type="range" min="100" max="2500" step="50" value="' +
      cutoff +
      '"><div class="row ticks"><span>0.1 s</span><span>2.5 s</span></div><div class="presets"><button data-time="1100">1.1 s</button><button data-time="2000">2.0 s</button></div><div class="counts" aria-live="polite"><div class="count short">Short waits<b id="short"></b></div><div class="count long">Longer waits<b id="long"></b></div></div></div></div><div id="conclusion"></div><p class="small">1,000 simulated sessions per schedule · Three attempts allowed. Ready means simulated identification finished by the selected time. Actual guide display was not measured.</p>'
    $('limit').oninput = (e) => {
      cutoff = Number(e.target.value)
      readout(rows)
    }
    for (const btn of document.querySelectorAll('[data-time]'))
      btn.onclick = () => {
        cutoff = Number(btn.dataset.time)
        $('limit').value = cutoff
        readout(rows)
      }
    readout(rows)
  } else if (result.mode === 'pressure') {
    impact(
      'Can the invite form stay responsive?',
      'A cap keeps at most 64 optional events outstanding during failure. Verify input latency on a slower device before assuming the page feels faster.',
      'How much telemetry can we lose?',
      'Compare missing and duplicate events with host-side invitation records. All 1,000 events fail in this stress test. A bounded queue makes that loss measurable.'
    )
    $('panel').innerHTML =
      '<table><thead><tr><th>Policy</th><th>Script tries</th><th>Peak events</th><th>Pending</th></tr></thead><tbody>' +
      rows
        .map(
          (r, i) =>
            '<tr><td>' +
            ['Direct calls', 'Load once', 'Bounded buffer'][i] +
            '</td><td>' +
            r.scripts +
            '</td><td>' +
            fmt(r.peakEvents) +
            '</td><td>' +
            fmt(r.pending) +
            '</td></tr>'
        )
        .join('') +
      '</tbody></table><h2>No events succeed during a permanent outage.</h2><p style="margin:10px 0">The buffer accounts for every event and limits outstanding work. ' +
      rows[2].overflow +
      ' hit the cap and ' +
      rows[2].unavailable +
      ' were marked unavailable. Loading once skips all 1,000 early events.</p><p class="small">100 calls/s over 10 seconds. Each script insertion fails after 100 ms. Pending calls measured at 16 seconds. Script attempts count local insertions. HTTP traffic was not measured here.</p>'
  } else {
    $('panel').innerHTML =
      legend('Fixed delay', 'Randomized delay') +
      '<div id="chart"></div><div id="conclusion">The peak per 25 ms interval falls from ' +
      fmt(rows[0].peak) +
      ' to ' +
      fmt(rows[1].peak) +
      ' retry attempts.</div><p class="small">1,000 simulated clients start together. Both schedules make 2,000 retries with nearly equal average delays by design. The chart excludes the initial burst.</p>'
    chart(rows, true)
    impact(
      'Can users recover together?',
      'Random delays spread retries across time. Measure when the guide actually appears for users returning after an outage.',
      'Can the system absorb the peak?',
      'Compare retry peaks, error rate and completed tasks during recovery. The model shifts the same retry volume in time. It does not measure server cost.'
    )
  }
  $('panel').setAttribute('aria-busy', 'false')
  const label =
    result.mode === 'recovery'
      ? measuredOutage(result.ms)
      : result.mode === 'pressure'
      ? 'queue pressure'
      : 'retry waves'
  const key = result.mode + ':' + (result.ms ?? '')
  const repeat = last && last.key === key
  const identical = repeat && last.json === JSON.stringify(rows)
  const matched = result.ok && (!repeat || identical)
  if (!matched) throw new Error('reference')
  runCount++
  $('status').className = ''
  $('status').textContent =
    'Run ' + runCount + ' · ' + label + ' · ' + 'Reference matched · Loader passed'
  const info =
    trigger === 'verify' && identical
      ? 'Identical to run ' + (runCount - 1) + '. Same inputs, same result.'
      : trigger === 'auto'
      ? 'Recalculated automatically. Verify again to repeat this run.'
      : result.mode === 'recovery'
      ? 'Try 1.1 s and 2.0 s. Verify again repeats the same inputs.'
      : 'Verify again repeats the same inputs.'
  $('detail').textContent = (fallback ? 'Main thread fallback. ' : '') + info
  last = { key, json: JSON.stringify(rows) }
  $('run').disabled = false
  $('run').textContent = 'Verify again'
  $('actions').classList.toggle('confirmed', matched)
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => $('actions').classList.remove('confirmed'), 1900)
}
function calculate(trigger = 'first') {
  const id = ++request,
    ms = Number($('ms').value),
    job = { mode, ms }
  cancelRun?.()
  // Invalidate old results before changing the scenario label.
  const panel = $('panel')
  if (current) panel.style.minHeight = panel.offsetHeight + 'px'
  current = null
  panel.setAttribute('aria-busy', 'true')
  panel.innerHTML = '<p class="loading">Running the experiment…</p>'
  $('impact').hidden = true
  $('title').textContent = titles[mode]
  $('outage').hidden = mode !== 'recovery'
  $('actions').classList.remove('confirmed')
  $('status').className = 'pending'
  $('status').textContent = 'Running test ' + (runCount + 1) + '…'
  $('contract').textContent = 'Checking loader behavior…'
  $('detail').textContent = 'Checking the public loader and comparing with the Node reference.'
  $('run').disabled = true
  $('run').textContent = 'Verifying…'
  let worker,
    timer,
    done = false,
    fallback = false
  const active = () => !done && id === request
  function stopWorker() {
    clearTimeout(timer)
    if (worker) {
      worker.onmessage = worker.onmessageerror = worker.onerror = null
      worker.terminate()
      worker = null
    }
  }
  const deadline = setTimeout(() => failure('timeout'), 12000)
  cancelRun = () => {
    done = true
    clearTimeout(deadline)
    stopWorker()
  }
  function failure(reason) {
    if (!active()) return
    cancelRun()
    current = null
    last = null
    $('impact').hidden = true
    panel.style.minHeight = ''
    panel.setAttribute('aria-busy', 'false')
    panel.innerHTML =
      '<p class="loading">Results withheld. <a href="https://github.com/Androkzn/Androkzn/tree/main/labs/userflow-sdk">View the saved results on GitHub</a>.</p>'
    $('status').textContent =
      {
        reference: 'Results differ from the reference.',
        loader: 'The loader check failed.',
        timeout: 'Verification timed out.'
      }[reason] || 'Could not complete the run.'
    $('status').className = 'fail'
    $('detail').textContent = 'Retry the check or reload this page.'
    $('contract').textContent =
      reason === 'loader' ? 'Loader verification failed.' : 'Full verification did not complete.'
    $('run').disabled = false
    $('run').textContent = 'Retry'
  }
  const contract = Promise.resolve()
    .then(() => window.checkLoaderContract())
    .catch(() => {
      throw new Error('loader')
    })
  const study = new Promise((resolve, reject) => {
    function local() {
      if (!active() || fallback) return
      fallback = true
      stopWorker()
      Promise.resolve()
        .then(() => window.runStudy(job.mode, ms))
        .then(resolve, reject)
    }
    try {
      worker = new Worker('engine.js?v=5')
      worker.onmessage = (e) => {
        if (!active() || fallback) return
        if (!e.data || e.data.error) return local()
        stopWorker()
        resolve(e.data)
      }
      worker.onerror = (e) => {
        e.preventDefault()
        local()
      }
      worker.onmessageerror = local
      timer = setTimeout(local, 5000)
      worker.postMessage(job)
    } catch {
      local()
    }
  })
  Promise.all([contract, study])
    .then(([message, result]) => {
      if (!active()) return
      if (!message) throw new Error('loader')
      if (
        result?.ok !== true ||
        result.mode !== job.mode ||
        (job.mode === 'recovery' && result.ms !== ms)
      )
        throw new Error('reference')
      panel.style.minHeight = ''
      $('contract').textContent = message
      show(result, trigger, fallback)
      cancelRun()
    })
    .catch((err) => failure(err?.message))
}
const tabs = document.querySelectorAll('[data-mode]')
for (const tab of tabs)
  tab.onclick = () => {
    mode = tab.dataset.mode
    for (const b of tabs) b.setAttribute('aria-pressed', String(b === tab))
    calculate('auto')
  }
$('run').onclick = () => calculate('verify')
$('ms').onchange = () => calculate('auto')
window.addEventListener('resize', () => {
  if (current && current.mode !== 'pressure') chart(current.rows, current.mode === 'waves')
})
calculate()
