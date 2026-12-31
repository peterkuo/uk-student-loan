'use strict';

// Official GOV.UK / SLC 2026-27 tax year parameters (Great Britain / UK).
const BASE_TAX_YEAR = 2026;
const RPI_2026_PCT = 4.1;
const CAP_2026_PCT = 6.0;

const PLANS = {
  plan1: {
    id: 'plan1',
    label: 'Plan 1',
    shortNote: 'Pre-2012 Eng/Wales · NI',
    threshold: 26900,
    rate: 0.09,
    writeOffYears: 25,
    interestMode: 'flat_rpi'
  },
  plan2: {
    id: 'plan2',
    label: 'Plan 2',
    shortNote: 'Eng (2012–23) · Wales',
    threshold: 29385,
    upperThreshold: 52885,
    rate: 0.09,
    writeOffYears: 30,
    interestMode: 'sliding'
  },
  plan4: {
    id: 'plan4',
    label: 'Plan 4',
    shortNote: 'Scotland (SAAS)',
    threshold: 33795,
    rate: 0.09,
    writeOffYears: 30,
    interestMode: 'flat_rpi'
  },
  plan5: {
    id: 'plan5',
    label: 'Plan 5',
    shortNote: 'Eng (Aug 2023+)',
    threshold: 25000,
    rate: 0.09,
    writeOffYears: 40,
    interestMode: 'flat_rpi'
  },
  postgrad: {
    id: 'postgrad',
    label: 'Postgrad',
    shortNote: 'Master’s / Doctoral',
    threshold: 21000,
    rate: 0.06,
    writeOffYears: 30,
    interestMode: 'rpi_plus_3'
  }
};

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  plan: 'plan2',
  balance: 45000,
  salary: 38000,
  yearsRepaid: 0,
  overpay: 0,
  salaryGrowth: 3.0,
  futureRpi: 3.0
});

const EXAMPLE_SCENARIOS = [
  { plan: 'plan2', balance: 48000, salary: 34000, yearsRepaid: 2, overpay: 150, salaryGrowth: 3.0, futureRpi: 3.0 },
  { plan: 'plan2', balance: 32000, salary: 58000, yearsRepaid: 4, overpay: 250, salaryGrowth: 3.5, futureRpi: 3.0 },
  { plan: 'plan5', balance: 45000, salary: 42000, yearsRepaid: 0, overpay: 100, salaryGrowth: 3.0, futureRpi: 3.0 }
];

function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeState(raw) {
  const inputObj = raw && typeof raw === 'object' ? raw : {};
  const planKey = Object.hasOwn(PLANS, inputObj.plan) ? inputObj.plan : DEFAULT_STATE.plan;
  const plan = PLANS[planKey];
  return {
    schemaVersion: 1,
    plan: planKey,
    balance: Math.round(clampNumber(inputObj.balance, 0, 500000, DEFAULT_STATE.balance)),
    salary: Math.round(clampNumber(inputObj.salary, 0, 500000, DEFAULT_STATE.salary)),
    yearsRepaid: Math.round(clampNumber(inputObj.yearsRepaid, 0, plan.writeOffYears - 1, DEFAULT_STATE.yearsRepaid)),
    overpay: Math.round(clampNumber(inputObj.overpay, 0, 10000, DEFAULT_STATE.overpay)),
    salaryGrowth: Math.round(clampNumber(inputObj.salaryGrowth, -5, 20, DEFAULT_STATE.salaryGrowth) * 10) / 10,
    futureRpi: Math.round(clampNumber(inputObj.futureRpi, 0, 15, DEFAULT_STATE.futureRpi) * 10) / 10
  };
}

function interestRateForYear(plan, salary, threshold, upperThreshold, yearIndex, futureRpiPct) {
  const rpi = yearIndex === 0 ? RPI_2026_PCT : futureRpiPct;
  const cap = yearIndex === 0 ? CAP_2026_PCT : Infinity;
  if (plan.interestMode === 'flat_rpi') return rpi;
  if (plan.interestMode === 'rpi_plus_3') return Math.min(rpi + 3, cap);
  if (salary <= threshold) return Math.min(rpi, cap);
  if (salary >= upperThreshold) return Math.min(rpi + 3, cap);
  const ratio = (salary - threshold) / (upperThreshold - threshold);
  return Math.min(rpi + 3 * ratio, cap);
}

function simulateTrack(state, extraMonthly) {
  const plan = PLANS[state.plan];
  const remainingYears = Math.max(1, plan.writeOffYears - state.yearsRepaid);
  let balance = state.balance;
  let salary = state.salary;
  let threshold = plan.threshold;
  let upperThreshold = plan.upperThreshold || plan.threshold;
  let totalPaid = 0;
  let totalInterest = 0;
  let payoffMonths = null;
  const yearly = [];

  if (balance <= 0) {
    return {
      paidOff: true,
      payoffMonths: 0,
      payoffYear: BASE_TAX_YEAR,
      writeOffYear: BASE_TAX_YEAR + remainingYears,
      remainingYears,
      firstMonthlyPaye: 0,
      totalPaid: 0,
      totalInterest: 0,
      writtenOff: 0,
      yearly: [{ year: BASE_TAX_YEAR, salary, threshold, ratePct: 0, paid: 0, endBalance: 0 }]
    };
  }

  let firstMonthlyPaye = Math.max(0, ((salary - threshold) * plan.rate) / 12);

  for (let y = 0; y < remainingYears; y++) {
    if (y > 0) {
      salary = salary * (1 + state.salaryGrowth / 100);
      const thrFactor = 1 + state.futureRpi / 100;
      threshold = threshold * thrFactor;
      upperThreshold = upperThreshold * thrFactor;
    }

    const ratePct = interestRateForYear(plan, salary, threshold, upperThreshold, y, state.futureRpi);
    const monthlyRate = ratePct / 100 / 12;
    const mandatoryMonthly = Math.max(0, ((salary - threshold) * plan.rate) / 12);
    let yearPaid = 0;

    for (let m = 0; m < 12; m++) {
      if (balance <= 0.005) {
        balance = 0;
        break;
      }
      const interest = balance * monthlyRate;
      balance += interest;
      totalInterest += interest;
      const due = mandatoryMonthly + extraMonthly;
      const payment = Math.min(balance, due);
      balance -= payment;
      totalPaid += payment;
      yearPaid += payment;
      if (balance <= 0.005) {
        balance = 0;
        if (payoffMonths === null) payoffMonths = y * 12 + m + 1;
        break;
      }
    }

    yearly.push({
      year: BASE_TAX_YEAR + y,
      salary: Math.round(salary),
      threshold: Math.round(threshold),
      ratePct: Math.round(ratePct * 10) / 10,
      paid: Math.round(yearPaid),
      endBalance: Math.round(balance)
    });
  }

  const paidOff = balance <= 0.005;
  const writeOffYear = BASE_TAX_YEAR + remainingYears;
  const payoffYear = paidOff
    ? BASE_TAX_YEAR + Math.ceil((payoffMonths || 0) / 12)
    : writeOffYear;

  return {
    paidOff,
    payoffMonths,
    payoffYear,
    writeOffYear,
    remainingYears,
    firstMonthlyPaye,
    totalPaid: Math.round(totalPaid),
    totalInterest: Math.round(totalInterest),
    writtenOff: paidOff ? 0 : Math.round(balance),
    yearly
  };
}

function simulateLoan(rawState) {
  const state = sanitizeState(rawState);
  const standard = simulateTrack(state, 0);
  const withOverpay = state.overpay > 0 ? simulateTrack(state, state.overpay) : null;
  const netDelta = withOverpay ? standard.totalPaid - withOverpay.totalPaid : 0;
  return { state, plan: PLANS[state.plan], standard, withOverpay, netDelta };
}

function formatGBP(amount) {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '−' : '';
  return sign + '£' + Math.abs(rounded).toLocaleString('en-GB');
}

function encodeHash(state) {
  const params = new URLSearchParams();
  params.set('plan', state.plan);
  params.set('bal', String(state.balance));
  params.set('sal', String(state.salary));
  params.set('yrs', String(state.yearsRepaid));
  params.set('over', String(state.overpay));
  if (state.salaryGrowth !== DEFAULT_STATE.salaryGrowth) params.set('sg', String(state.salaryGrowth));
  if (state.futureRpi !== DEFAULT_STATE.futureRpi) params.set('rpi', String(state.futureRpi));
  return '#' + params.toString();
}

function decodeHash(hashStr) {
  if (!hashStr || hashStr.length < 2) return null;
  const params = new URLSearchParams(hashStr.startsWith('#') ? hashStr.slice(1) : hashStr);
  if (!params.has('plan') && !params.has('bal') && !params.has('sal')) return null;
  return sanitizeState({
    plan: params.get('plan'),
    balance: params.get('bal'),
    salary: params.get('sal'),
    yearsRepaid: params.get('yrs'),
    overpay: params.get('over'),
    salaryGrowth: params.has('sg') ? params.get('sg') : DEFAULT_STATE.salaryGrowth,
    futureRpi: params.has('rpi') ? params.get('rpi') : DEFAULT_STATE.futureRpi
  });
}

if (typeof document !== 'undefined') {
  const STORAGE_KEY = 'uk-student-loan.state.v1';
  const el = id => document.getElementById(id);
  const dialog = document.querySelector('dialog');
  const toast = el('toast');
  const toastText = el('toastText');
  const toastUndo = el('toastUndo');
  const fatalBanner = el('fatalBanner');
  let toastTimer = 0;
  let undoAction = null;
  let exampleIdx = 0;

  function showFatalBanner() {
    if (fatalBanner) fatalBanner.hidden = false;
  }

  window.addEventListener('error', showFatalBanner);
  window.addEventListener('unhandledrejection', showFatalBanner);

  function hideToast() {
    if (!toast) return;
    clearTimeout(toastTimer);
    undoAction = null;
    if (toastUndo) toastUndo.hidden = true;
    toast.classList.remove('show', 'has-action');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }

  function showToast(message, options = {}) {
    if (!toast || !toastText) return;
    clearTimeout(toastTimer);
    toastText.textContent = String(message ?? '');
    if (typeof options.onUndo === 'function' && toastUndo) {
      undoAction = options.onUndo;
      toastUndo.hidden = false;
      toast.classList.add('has-action');
    } else if (toastUndo) {
      undoAction = null;
      toastUndo.hidden = true;
      toast.classList.remove('has-action');
    }
    if (typeof toast.showPopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
    toast.classList.add('show');
    const duration = options.durationMs || (undoAction ? 4500 : 1800);
    toastTimer = setTimeout(hideToast, duration);
  }

  if (toastUndo) {
    toastUndo.onclick = () => {
      const fn = undoAction;
      hideToast();
      if (fn) fn();
    };
  }

  if (el('fatalResetBtn')) {
    el('fatalResetBtn').onclick = () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      if (location.protocol !== 'file:') {
        try { history.replaceState(null, '', location.pathname); } catch {}
      }
      state = sanitizeState(DEFAULT_STATE);
      if (fatalBanner) fatalBanner.hidden = true;
      render();
    };
  }

  function loadInitialState() {
    const fromHash = decodeHash(location.hash);
    if (fromHash) return fromHash;
    let saved = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch {
      saved = null;
    }
    if (saved && saved.schemaVersion === 1) return sanitizeState(saved);
    return sanitizeState(DEFAULT_STATE);
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    if (location.protocol !== 'file:') {
      try {
        history.replaceState(null, '', encodeHash(state));
      } catch {}
    }
  }

  let state = loadInitialState();

  function translateChrome() {
    const t = messages.en;
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    el('version').textContent = (typeof RELEASE === 'string' ? RELEASE : 'v001') + ' · Beta';
    const activeVer = el('activeVersion');
    if (activeVer) activeVer.textContent = (typeof RELEASE === 'string' ? RELEASE : 'v001') + ' · Beta';
    el('help').setAttribute('aria-label', t.help);
    el('close').setAttribute('aria-label', t.close);
    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (Object.hasOwn(t, key)) node.textContent = t[key];
    }
    const fb = el('feedback');
    if (fb) {
      const ver = typeof RELEASE === 'string' ? RELEASE : 'v001';
      const params = new URLSearchParams({ app: 'uk-student-loan', v: ver, lang: 'en' });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
  }

  function renderChart(sim) {
    const svg = el('chartSvg');
    if (!svg) return;
    const W = 600, H = 210;
    const pad = { top: 14, right: 16, bottom: 28, left: 56 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const std = sim.standard.yearly;
    const over = sim.withOverpay ? sim.withOverpay.yearly : null;
    const startBal = state.balance;
    let maxBal = Math.max(startBal, 1000);
    for (const r of std) if (r.endBalance > maxBal) maxBal = r.endBalance;
    if (over) for (const r of over) if (r.endBalance > maxBal) maxBal = r.endBalance;
    maxBal = Math.ceil(maxBal / 5000) * 5000;

    const n = std.length;
    const xAt = idx => pad.left + (n === 0 ? 0 : (idx / n) * plotW);
    const yAt = val => pad.top + plotH - (val / maxBal) * plotH;

    const stdPoints = [{ x: xAt(0), y: yAt(startBal) }];
    std.forEach((r, i) => stdPoints.push({ x: xAt(i + 1), y: yAt(r.endBalance) }));

    let overPoints = null;
    if (over) {
      overPoints = [{ x: xAt(0), y: yAt(startBal) }];
      over.forEach((r, i) => overPoints.push({ x: xAt(i + 1), y: yAt(r.endBalance) }));
    }

    const toPath = pts => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = toPath(stdPoints) + ` L${stdPoints[stdPoints.length - 1].x.toFixed(1)},${yAt(0).toFixed(1)} L${stdPoints[0].x.toFixed(1)},${yAt(0).toFixed(1)} Z`;

    const ns = 'http://www.w3.org/2000/svg';
    svg.replaceChildren();

    const addSvg = (tag, attrs, text) => {
      const node = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      if (text !== undefined) node.textContent = text;
      svg.appendChild(node);
      return node;
    };

    // Grid lines (0, 50%, 100%)
    for (const frac of [0, 0.5, 1]) {
      const val = Math.round(maxBal * frac);
      const y = yAt(val);
      addSvg('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: '#dedbd0', 'stroke-width': 1 });
      const label = val >= 1000 ? '£' + Math.round(val / 1000) + 'k' : '£' + val;
      addSvg('text', {
        x: pad.left - 8, y: y + 4, 'text-anchor': 'end', fill: '#59655c', 'font-size': 11, 'font-family': 'system-ui, sans-serif'
      }, label);
    }

    // Area + Standard curve
    addSvg('path', { d: areaPath, fill: '#345747', opacity: 0.08 });
    addSvg('path', { d: toPath(stdPoints), fill: 'none', stroke: '#345747', 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });

    // Overpay curve
    if (overPoints) {
      addSvg('path', {
        d: toPath(overPoints), fill: 'none', stroke: '#8c5a2b', 'stroke-width': 2.5,
        'stroke-dasharray': '6 4', 'stroke-linejoin': 'round', 'stroke-linecap': 'round'
      });
    }

    // X-axis year ticks (start, mid, end)
    const ticks = [0, Math.floor(n / 2), n];
    for (const idx of new Set(ticks)) {
      const x = xAt(idx);
      const yr = BASE_TAX_YEAR + idx;
      const anchor = idx === 0 ? 'start' : idx === n ? 'end' : 'middle';
      addSvg('text', {
        x, y: H - 6, 'text-anchor': anchor, fill: '#59655c', 'font-size': 11, 'font-family': 'system-ui, sans-serif'
      }, String(yr));
    }

    el('legendOverpay').hidden = !overPoints;
  }

  function renderSchedule(sim) {
    const tbody = el('scheduleBody');
    if (!tbody) return;
    tbody.replaceChildren();
    for (const row of sim.standard.yearly) {
      const tr = document.createElement('tr');
      const cells = [
        String(row.year),
        formatGBP(row.salary),
        formatGBP(row.threshold),
        row.ratePct.toFixed(1) + '%',
        formatGBP(row.paid),
        formatGBP(row.endBalance)
      ];
      for (const text of cells) {
        const td = document.createElement('td');
        td.textContent = text;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  }

  function syncInputsToState() {
    for (const key of Object.keys(PLANS)) {
      const btn = el('plan-' + key);
      if (btn) btn.setAttribute('aria-pressed', String(state.plan === key));
    }
    const yearsInput = el('yearsRepaid');
    if (yearsInput) yearsInput.max = String(PLANS[state.plan].writeOffYears - 1);

    const pairs = [
      ['balance', state.balance],
      ['salary', state.salary],
      ['yearsRepaid', state.yearsRepaid],
      ['overpay', state.overpay],
      ['salaryGrowth', state.salaryGrowth],
      ['futureRpi', state.futureRpi]
    ];
    for (const [id, val] of pairs) {
      const input = el(id);
      if (input && document.activeElement !== input) input.value = String(val);
    }

    for (const amt of [0, 100, 250, 500]) {
      const chip = el('overpay-' + amt);
      if (chip) chip.setAttribute('aria-pressed', String(state.overpay === amt));
    }

    el('planDesc').textContent = PLANS[state.plan].shortNote;
    el('assumptionsSummary').textContent = `${state.salaryGrowth.toFixed(1)}% pay · ${state.futureRpi.toFixed(1)}% RPI`;
  }

  function render() {
    syncInputsToState();
    const sim = simulateLoan(state);
    const { plan, standard, withOverpay, netDelta } = sim;

    const card = el('verdictCard');
    card.classList.remove('tone-waste', 'tone-save');

    const badge = el('verdictBadge');
    const yearEl = el('verdictYear');
    const titleEl = el('verdictTitle');
    const detailEl = el('verdictDetail');

    if (state.balance <= 0) {
      badge.textContent = 'ZERO BALANCE';
      yearEl.textContent = `${plan.label} · ${plan.writeOffYears}y term`;
      titleEl.textContent = 'No student loan left to repay';
      detailEl.textContent = 'Enter your current student loan balance to see whether standard PAYE clears it before write-off.';
    } else if (withOverpay) {
      if (!standard.paidOff && netDelta < 0) {
        card.classList.add('tone-waste');
        badge.textContent = 'OVERPAYING WASTES CASH';
        yearEl.textContent = `Write-off ${standard.writeOffYear} · ${standard.remainingYears} yrs left`;
        titleEl.textContent = `Overpaying ${formatGBP(state.overpay)}/mo wastes ${formatGBP(Math.abs(netDelta))}`;
        detailEl.textContent = withOverpay.paidOff
          ? `On standard PAYE you only repay ${formatGBP(standard.totalPaid)} before ${formatGBP(standard.writtenOff)} is written off in ${standard.writeOffYear}. Overpaying forces you to pay ${formatGBP(withOverpay.totalPaid)} in full.`
          : `Both paths still reach write-off in ${standard.writeOffYear}. Paying ${formatGBP(state.overpay)}/mo extra just cuts your write-off from ${formatGBP(standard.writtenOff)} to ${formatGBP(withOverpay.writtenOff)}.`;
      } else if (netDelta > 0) {
        card.classList.add('tone-save');
        badge.textContent = 'OVERPAYING SAVES MONEY';
        const yrsSaved = ((standard.payoffMonths - withOverpay.payoffMonths) / 12).toFixed(1);
        yearEl.textContent = `Clears in ${withOverpay.payoffYear} (${yrsSaved} yrs sooner)`;
        titleEl.textContent = `Overpaying ${formatGBP(state.overpay)}/mo saves ${formatGBP(netDelta)}`;
        detailEl.textContent = `Because you are on track to pay off your ${plan.label} balance in full before ${standard.writeOffYear}, extra payments dodge compounding interest and shorten your debt.`;
      } else {
        badge.textContent = 'NEUTRAL IMPACT';
        yearEl.textContent = `Write-off ${standard.writeOffYear}`;
        titleEl.textContent = 'Overpayment breaks even';
        detailEl.textContent = 'Your total cash repaid is unchanged under these assumptions.';
      }
    } else if (!standard.paidOff) {
      card.classList.add('tone-waste');
      badge.textContent = 'WRITTEN OFF';
      yearEl.textContent = `${standard.writeOffYear} · ${standard.remainingYears} yrs left`;
      titleEl.textContent = `${formatGBP(standard.writtenOff)} written off — overpaying likely wastes cash`;
      detailEl.textContent = `At ${formatGBP(state.salary)} with ${state.salaryGrowth.toFixed(1)}% annual pay growth, PAYE repays ${formatGBP(standard.totalPaid)} total before cancellation. Test +£100/mo above to verify.`;
    } else {
      card.classList.add('tone-save');
      badge.textContent = 'PAID OFF IN FULL';
      const yrs = ((standard.payoffMonths || 0) / 12).toFixed(1);
      yearEl.textContent = `Clears in ${standard.payoffYear} (~${yrs} yrs)`;
      titleEl.textContent = `Paid off in ${standard.payoffYear} before ${standard.writeOffYear} write-off`;
      detailEl.textContent = `Your projected earnings clear the full balance plus ${formatGBP(standard.totalInterest)} interest. Overpaying could cut that interest bill — try +£100/mo above.`;
    }

    el('kpiMonthly').textContent = formatGBP(standard.firstMonthlyPaye) + '/mo';
    el('kpiMonthlySub').textContent = `${Math.round(plan.rate * 100)}% above ${formatGBP(plan.threshold)}`;

    el('kpiStdTotal').textContent = formatGBP(standard.totalPaid);
    el('kpiStdTotalSub').textContent = standard.paidOff ? `Clears in ${standard.payoffYear}` : `Until ${standard.writeOffYear} write-off`;

    el('kpiWriteOff').textContent = formatGBP(standard.writtenOff);
    el('kpiWriteOffSub').textContent = standard.paidOff ? '£0 — cleared early' : `Cancelled in ${standard.writeOffYear}`;

    if (withOverpay) {
      const sign = netDelta > 0 ? '+' : '';
      el('kpiOverpayImpact').textContent = sign + formatGBP(netDelta);
      el('kpiOverpaySub').textContent = netDelta >= 0
        ? `Total paid: ${formatGBP(withOverpay.totalPaid)}`
        : `Extra cash paid vs PAYE`;
    } else {
      el('kpiOverpayImpact').textContent = '—';
      el('kpiOverpaySub').textContent = 'Set extra £/mo to compare';
    }

    renderChart(sim);
    renderSchedule(sim);
    saveState(state);
    return sim;
  }

  function updateFromInput(patch) {
    state = sanitizeState({ ...state, ...patch });
    render();
  }

  for (const key of Object.keys(PLANS)) {
    const btn = el('plan-' + key);
    if (btn) btn.onclick = () => updateFromInput({ plan: key });
  }

  for (const amt of [0, 100, 250, 500]) {
    const chip = el('overpay-' + amt);
    if (chip) chip.onclick = () => updateFromInput({ overpay: amt });
  }

  const numBindings = [
    ['balance', 'balance'],
    ['salary', 'salary'],
    ['yearsRepaid', 'yearsRepaid'],
    ['overpay', 'overpay'],
    ['salaryGrowth', 'salaryGrowth'],
    ['futureRpi', 'futureRpi']
  ];
  for (const [id, field] of numBindings) {
    const input = el(id);
    if (!input) continue;
    input.oninput = () => {
      if (input.value === '') return;
      updateFromInput({ [field]: input.value });
    };
    input.onchange = () => {
      updateFromInput({ [field]: input.value === '' ? DEFAULT_STATE[field] : input.value });
    };
  }

  el('exampleBtn').onclick = () => {
    const preset = EXAMPLE_SCENARIOS[exampleIdx % EXAMPLE_SCENARIOS.length];
    exampleIdx++;
    state = sanitizeState(preset);
    render();
    showToast(`Loaded ${PLANS[state.plan].label} example`);
  };

  el('resetBtn').onclick = () => {
    const previous = { ...state };
    state = sanitizeState(DEFAULT_STATE);
    render();
    showToast('Reset to defaults', {
      durationMs: 4500,
      onUndo: () => {
        state = sanitizeState(previous);
        render();
      }
    });
  };

  el('shareBtn').onclick = async () => {
    const sim = simulateLoan(state);
    const baseUrl = location.protocol === 'file:'
      ? 'https://peterkuo.github.io/uk-student-loan/'
      : location.origin + location.pathname;
    const shareUrl = baseUrl + encodeHash(state);
    const verdict = sim.withOverpay
      ? (sim.netDelta < 0
        ? `Overpaying ${formatGBP(state.overpay)}/mo wastes ${formatGBP(Math.abs(sim.netDelta))}`
        : `Overpaying ${formatGBP(state.overpay)}/mo saves ${formatGBP(sim.netDelta)}`)
      : (sim.standard.paidOff
        ? `Paid off in ${sim.standard.payoffYear}`
        : `${formatGBP(sim.standard.writtenOff)} written off in ${sim.standard.writeOffYear}`);
    const summary = `UK Student Loan Write-Off (${sim.plan.label}, 2026–27): ${formatGBP(state.balance)} balance, ${formatGBP(state.salary)} salary → ${verdict}. ${shareUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'UK Student Loan Write-Off', text: summary, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(summary);
      showToast('Scenario summary & link copied');
    } catch {
      const box = document.createElement('textarea');
      box.value = summary;
      box.setAttribute('readonly', '');
      box.style.position = 'fixed';
      box.style.opacity = '0';
      document.body.appendChild(box);
      box.select();
      try { document.execCommand('copy'); } catch {}
      box.remove();
      showToast('Scenario summary & link copied');
    }
  };

  el('help').onclick = () => dialog.showModal();

  document.addEventListener('keydown', event => {
    if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !dialog.open) {
        event.preventDefault();
        dialog.showModal();
      }
    }
  });

  window.addEventListener('hashchange', () => {
    const next = decodeHash(location.hash);
    if (next) {
      state = next;
      render();
    }
  });

  translateChrome();
  render();
}

if (typeof module !== 'undefined') {
  module.exports = { PLANS, DEFAULT_STATE, sanitizeState, simulateLoan, formatGBP, encodeHash, decodeHash };
}

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
