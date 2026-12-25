let missionID = 0,
  fieldFilter = 'All';
const fieldState = (i = missionID) => db.expeditions?.[i] || freshField();
const fieldArt = (i) =>
  `<span aria-hidden="true" class="fieldArt sheet${i < 6 ? 1 : 2}" style="background-position:${(i % 3) * 50}% ${i % 6 < 3 ? 0 : 100}%"></span>`;
const fieldPercent = (s) => Math.floor(((fieldCredit(s) + Number(!!s.saved)) * 100) / 13);
const fieldTags = [
  'All',
  'AI & data',
  'Space',
  'Signals',
  'Energy',
  'Robotics',
  'Creative tech',
  'Physics',
  'Structures',
  'Earth & data',
];
function fieldCard(i) {
  const f = fields[i],
    s = fieldState(i);
  return btn(
    fieldArt(i) +
      `<span class="fbody"><span class="row"><small class="eyebrow">${f.area}</small><small>${s.time ? fieldPercent(s) + '% complete' : 'Mission ' + pad(i + 1)}</small></span><strong>${f.name}</strong><span>${f.brief}</span><span class="row foot"><b>${s.time ? 'Resume mission' : '6 problems · 1 design'}</b>${icon('arrow')}</span></span>`,
    'mission:' + i,
    'fieldCard',
  );
}
function fieldHome() {
  return `<div class="row topline"><h2>Explore missions</h2>${btn('All 12 missions ' + icon('arrow'), 'Missions', '')}</div><div class="tiles frontfields">${[0, 1, 2].map(fieldCard).join('')}</div>`;
}
function fieldContinue() {
  const k = Object.keys(db.expeditions || {})
    .filter((i) => fieldPercent(fieldState(i)) < 100)
    .sort((a, b) => fieldState(b).time - fieldState(a).time)[0];
  return k === undefined
    ? ''
    : `<div class="info row"><div><small>Mission in progress · ${fieldPercent(fieldState(k))}%</small><h3>${fields[k].name}</h3></div>${btn('Continue', 'mission:' + k, 'secondary')}</div>`;
}
function fieldSearch(words) {
  const related = fields
    .map((f, i) => ({
      i,
      text: [f.name, f.area, f.brief, ...f.steps.map((t) => t.title)]
        .join(' ')
        .toLowerCase()
        .split(/[^a-z0-9]+/),
    }))
    .filter((r) => words.some((w) => r.text.includes(w)));
  return related.length
    ? `<div class="actions"><b>Related missions</b>${related.map(({ i }) => btn(fields[i].name + ' ' + icon('arrow'), 'mission:' + i, 'chip')).join('')}</div>`
    : '';
}
function fieldCatalog() {
  const records = Object.values(db.expeditions || {});
  const ids = fields
    .map((f, i) => i)
    .filter((i) => fieldFilter === 'All' || fields[i].area === fieldFilter);
  return `<section class="stack title campus">
 <div class="row"><div><div class="eyebrow">Applied learning</div><h1>Mission studio</h1></div>${'<div class="actions">' + btn('Classifier lab', 'Vision', 'secondary') + btn('Neural playground ' + icon('arrow'), 'Network', 'primary') + '</div>'}</div>
 <p class="leadin">Explore 12 real-world questions through calculation and design. Change the inputs, check your reasoning and keep a record of what works.</p>
 <div class="fstats">${[
   ['Missions complete', records.filter((s) => fieldPercent(s) === 100).length, 12],
   ['Practice checks', records.reduce((n, s) => n + fieldCredit(s), 0), 144],
   ['Designs saved', records.filter((s) => s.saved).length, 12],
 ]
   .map(
     ([t, v, n]) =>
       `<div><div class="row"><b>${t}</b><span>${v} / ${n}</span></div><progress aria-label="${t}" value="${v}" max="${n}"></progress></div>`,
   )
   .join('')}</div>
 ${fieldContinue()}<div class="actions">${fieldTags.map((x, i) => btn(x, 'fieldFilter:' + i, 'chip ' + (x === fieldFilter ? 'active' : ''))).join('')}</div>
 <div class="tiles">${ids.map(fieldCard).join('')}</div></section>`;
}
function fieldTop(back = false) {
  return `<div class="row">${btn(back ? '← ' + fields[missionID].name : '← All missions', back ? 'mission:' + missionID : 'Missions', 'link')}<span class="eyebrow">Mission ${pad(missionID + 1)} · ${fields[missionID].area}</span></div>`;
}
function missionPage() {
  const f = fields[missionID],
    s = fieldState(),
    c = fieldCredit(s),
    next = nextProblem(s),
    done = c === 12 && s.saved;
  return `<section class="campus stack title">${fieldTop()}
 <div class="fhero">${fieldArt(missionID)}<div class="stack"><span class="eyebrow">${done ? 'Mission complete' : c + ' of 12 checks · Design ' + (s.saved ? 'saved' : 'open')}</span><h1>${f.name}</h1><p>${f.brief}</p>
 <div class="actions">${done ? primary('View report', 'Report') : c === 12 ? primary('Build your design', 'Design') : primary(c ? 'Next problem' : 'Start practice', 'fieldTask:' + next)}${btn('Design bench', 'Design', 'chip')}</div></div></div>
 <div class="fieldSplit"><div class="stack"><h2>Practice</h2><p>Get two versions right per topic. A missed answer gives you a worked solution and a new set of numbers.</p>
 ${f.steps.map((t, i) => btn(`<span class="ordnum">${pad(i + 1)}</span><span>${t.title}</span><small>${s.skills[i].wins >= 2 ? '✓ 2/2' : s.skills[i].wins + '/2'}</small>${icon('arrow')}`, 'fieldTask:' + i, 'stepRow')).join('')}</div>
 <aside class="stack"><article class="panel stack"><span class="eyebrow">Design brief</span><h3>${f.project.measure[0]} ≥ ${f.project.target}</h3><p>${f.project.explain}</p>${btn(s.saved ? 'Edit design' : 'Try a design', 'Design')}</article>
 <div class="panel stack"><h3>Related lessons</h3>${f.links
   .split(' ')
   .map((id) => btn(title(packs[id]) + icon('arrow'), 'pick:' + id, 'link'))
   .join(
     '',
   )}${[1, 6].includes(missionID) ? btn('Train a classifier', 'Vision', 'primary') : ''}</div>${btn('View mission report', 'Report', 'secondary')}</aside></div></section>`;
}
function taskPage() {
  const s = fieldState(),
    i = s.turn,
    t = s.skills[i],
    v = fieldItem(missionID, i, t),
    open = t.state === 'open',
    ok = t.state === 'correct';
  const example = itemAt(missionID, i, (missionID * 7 + i * 13 + 37 * t.n + 51) % 120);
  return `<section class="slim stack campus">${fieldTop(true)}
 <div class="row"><h2>${v.title}</h2><span class="chip">${Math.min(2, t.wins)} / 2 correct</span></div>
 <div class="panel stack"><span class="eyebrow">${fields[missionID].name} · Problem ${pad(i + 1)}</span>
 <h3 class="askline">${v.prompt}</h3>
 ${
   open
     ? `<form id="fieldSolve" class="stack"><label>Answer in ${v.unit}<input name="amount" autocomplete="off" required maxlength="24" placeholder="Enter a number" aria-describedby="answerNote"></label><small id="answerNote">Round to the nearest hundredth if needed. Use a minus sign for negative values.</small><div role="status" id="fieldError"></div>
 <div class="actions"><button class="primary">Check answer</button>${btn('Hint', 'fieldHint')}${btn('Show solution', 'fieldReveal', 'link')}</div></form>
 ${t.help ? `<div class="info">${v.hint}</div>` : ''}
 <details><summary>Work through a different example</summary><p>${example.prompt}</p><p>${v.hint}</p><b>${example.formula} ≈ ${example.answer} ${v.unit}</b></details>`
     : `<div class="${ok ? 'good' : 'info'}"><b>${ok ? 'Correct' : t.state === 'revealed' ? 'Solution shown · no credit' : 'Your answer was ' + t.last + ' ' + v.unit + '. Try a new version.'}</b><p>${v.hint}</p><strong>${v.formula} ≈ ${v.answer} ${v.unit}</strong></div>
 <div class="actions">${ok ? primary(fieldCredit(s) === 12 ? 'Return to mission' : 'Continue', 'fieldNext') : ''}${btn('New numbers', 'fieldAgain', ok ? 'secondary' : 'primary')}</div>`
 }
 </div>
 <div class="row">${btn('Choose another problem', 'mission:' + missionID, 'link')}${btn('Design bench ' + icon('arrow'), 'Design', 'link')}</div></section>`;
}
function measures(m, pair) {
  const d = evaluateDesign(m, ...pair),
    p = fields[m].project;
  return `<div class="readings">${[d.result, d.cost].map((v, j) => `<div><span>${p.measure[j]}</span><strong>${v}</strong><small>${j ? (v <= p.limit ? '✓ ' : '') + 'At most ' + p.limit : (v >= p.target ? '✓ ' : '') + 'At least ' + p.target}</small></div>`).join('')}</div>`;
}
function designChart(m, [a, b]) {
  const p = fields[m].project;
  let cells = '';
  for (let x = 1; x <= 10; x++)
    for (let y = 1; y <= 10; y++) {
      const d = evaluateDesign(m, x, y),
        selected = x === a && y === b;
      cells +=
        `<rect x="${42 + x * 33}" y="${331 - y * 29}" width="29" height="25" rx="4" fill="${d.cost > p.limit ? '#de8861' : d.ok ? '#87ebd9' : '#304765'}" stroke="${selected ? 'white' : 'none'}" stroke-width="3"/>` +
        (selected ? `<circle cx="${56 + x * 33}" cy="${343 - y * 29}" r="5" fill="#0c1830"/>` : '');
    }
  return `<svg class="canvas" role="img" aria-label="Design map. Selected settings ${a}, ${b}. Blue falls short, orange exceeds budget, mint meets both goals." viewBox="0 0 460 400"><rect width="460" height="400" rx="18" fill="#0d1930"/>${cells}<g fill="#dae7fa" text-anchor="middle" font-size="14">${Array.from({ length: 10 }, (_, i) => `<text x="${89 + i * 33}" y="350">${i + 1}</text><text x="55" y="${320 - i * 29}">${i + 1}</text>`).join('')}<text x="240" y="378">${p.x}</text><text transform="translate(24,182) rotate(-90)">${p.y}</text></g></svg>`;
}
function fieldDesign() {
  const f = fields[missionID],
    s = fieldState(),
    p = f.project;
  return `<section class="stack title campus">${fieldTop(true)}<h2>Design bench</h2><div class="fieldSplit">
 <div class="stack"><div id="mapField" title="Select a design or use the two sliders">${designChart(missionID, s.settings)}</div>
 <div class="legend"><span>Short of target</span><span>Over budget</span><span>Meets both</span></div>
 ${s.saved ? `<details><summary>Compare with your saved design</summary><p>${p.x} · ${s.saved.settings[0]} &nbsp; ${p.y} · ${s.saved.settings[1]}</p>${measures(missionID, s.saved.settings)}<p>${esc(s.saved.memo)}</p></details>` : ''}</div>
 <form id="fieldBuild" class="panel stack"><span class="eyebrow">${f.name}</span><p>${p.explain}</p>
 <div id="fieldGauges" aria-live="polite">${measures(missionID, s.settings)}</div>
 ${[p.x, p.y].map((label, i) => `<label><span class="row">${label}<b id="readingF${i}">${s.settings[i]}</b></span><input type="range" min="1" max="10" value="${s.settings[i]}" data-design="${i}"></label>`).join('')}
 <label>Explain a tradeoff<textarea id="fieldMemo" maxlength="1500" placeholder="What did you change? What did it cost?">${esc(s.memo)}</textarea></label>
 <div id="designStatus" role="status"></div><button class="primary">${s.saved ? 'Update saved design' : 'Save to portfolio'}</button><small>Both targets and an explanation of at least 10 characters are required. Your explanation is for self-review.</small></form></div></section>`;
}
function fieldReport() {
  const s = fieldState(),
    f = fields[missionID],
    p = f.project;
  return `<section class="slim stack campus">${fieldTop(true)}
 <span class="eyebrow">${fieldPercent(s) === 100 ? 'Completed mission' : 'Work in progress'} · ${fieldPercent(s)}%</span><h2>${f.name}</h2><p>${f.brief}</p>
 ${s.saved ? `<div class="panel stack"><h3>Saved design · ${date(s.saved.time)}</h3><p>${p.explain}</p><b>${p.x} · ${s.saved.settings[0]} &nbsp; ${p.y} · ${s.saved.settings[1]}</b>${measures(missionID, s.saved.settings)}<p class="fieldNote">${esc(s.saved.memo)}</p></div>` : btn('Open the design bench', 'Design')}
 <h3>Problem history</h3><table class="numbers"><thead><tr><th>Topic</th><th>Correct</th><th>Missed or revealed</th></tr></thead><tbody>${s.skills.map((t, i) => `<tr><td>${f.steps[i].title}</td><td>${t.wins}</td><td>${t.miss}</td></tr>`).join('')}</tbody></table>
 <div class="actions">${btn('Print / PDF', 'print', 'primary')}${btn('Return to mission', 'mission:' + missionID)}</div></section>`;
}
function missionShelf() {
  const ids = Object.keys(db.expeditions || {});
  return !ids.length && !db.visionBest
    ? ''
    : `<section class="panel stack"><h3>Mission reports</h3>${ids.map((i) => btn(fields[i].name + ' · ' + fieldPercent(fieldState(i)) + '% ' + icon('arrow'), 'fieldReport:' + i, 'link')).join('')}${db.visionBest ? btn('Saved classifier · ' + visionScore(db.visionBest) + '/8 validation cases', 'visionRestore', 'secondary') : ''}</section>`;
}

function visionPlot(v) {
  const [x, y] = v.probe,
    p = predict(v, x, y),
    colors = ['#6addeb', '#ffb173'],
    X = (n) => 51 + 40 * n,
    Y = (n) => 445 - 40 * n;
  let surface = '';
  for (let i = 0; i <= 40; i++)
    for (let j = 0; j <= 40; j++)
      surface += `<rect x="${X(i / 4) - 5}" y="${Y(j / 4) - 5}" width="10.3" height="10.3" fill="${colors[predict(v, i / 4, j / 4).label]}"/>`;
  return `<svg class="canvas" viewBox="0 0 500 500" id="classifier" role="img" aria-label="Decision regions. Probe at ${x}, ${y}, predicted ${p.label ? 'square' : 'circle'}. Coordinates can also be entered below.">
 <rect width="500" height="500" rx="20" fill="#0b152b"/><g opacity=".18">${surface}</g>
 ${Array.from({ length: 11 }, (_, i) => `<path d="M51 ${Y(i)}h400 M${X(i)} 45v400" stroke="#d6eeff" stroke-width="1" opacity=".18"/><g fill="#d6eeff" font-size="13" text-anchor="middle"><text x="${X(i)}" y="468">${i}</text><text x="28" y="${Y(i) + 5}">${i}</text></g>`).join('')}
 ${p.nearest.map((q) => `<path d="M${X(x)} ${Y(y)} L${X(q.a)} ${Y(q.b)}" stroke="white" stroke-dasharray="4 5"/>`).join('')}
 ${v.points.map(([a, b, t]) => (t ? `<rect x="${X(a) - 8}" y="${Y(b) - 8}" width="16" height="16" rx="2" fill="${colors[1]}"/>` : `<circle cx="${X(a)}" cy="${Y(b)}" r="8" fill="${colors[0]}"/>`)).join('')}
 <circle cx="${X(x)}" cy="${Y(y)}" r="15" fill="none" stroke="white" stroke-width="2.5"/>
 <text x="250" y="26" font-size="14" text-anchor="middle" fill="white">● Circles &amp; ■ Squares · ${v.points.length} training examples</text>
 <text x="250" y="491" font-size="14" text-anchor="middle" fill="white">Feature x  →</text>
 </svg>`;
}
function classifierPage() {
  const v = db.vision || makeVision(),
    p = predict(v, ...v.probe),
    score = visionScore(v),
    old = db.visionBest;
  return `<section class="campus title stack">
 <div class="row">${btn('← Missions', 'Missions', 'link')}${btn('Neural playground ' + icon('arrow'), 'Network', 'link')}</div><h2>Train a classifier</h2>
 <p class="leadin">Add examples to teach a model two shapes. The background shows what it predicts at each location. Move the white ring to inspect a decision.</p>
 <div class="actions">${datasets.map((d, i) => btn(d.label, 'vSet:' + i, 'chip ' + (v.set === i ? 'active' : ''))).join('')}</div>
 <div class="fieldSplit"><div class="stack"><div>${visionPlot(v)}</div>
 <div class="actions">${[
   ['probe', 'Inspect'],
   ['0', '+ Circle'],
   ['1', '+ Square'],
   ['erase', 'Erase'],
 ]
   .map(([k, t]) => btn(t, 'vTool:' + k, 'chip ' + (v.tool === k ? 'active' : '')))
   .join('')}</div>
 <form id="vCoord" class="actions">${v.probe.map((n, i) => `<label>${i ? 'Y' : 'X'}<input type="number" name="${i ? 'y' : 'x'}" required min="0" max="10" value="${n}"></label>`).join('')}<button class="secondary">Apply tool</button></form></div>
 <div class="stack"><div class="panel stack"><div class="eyebrow">Nearest neighbors · live model</div>
 <h3 aria-live="polite">${p.label ? 'Square' : 'Circle'} at (${v.probe.join(', ')})</h3>
 <p>${p.label ? p.votes : v.k - p.votes} of the ${v.k} nearest examples vote for this shape. The dotted lines show which examples voted.</p>
 <div><b>Neighbors (k)</b><div class="actions">${[1, 3, 5, 7, 9].map((k) => btn(k, 'vK:' + k, 'chip ' + (k === v.k ? 'active' : ''), k > v.points.length ? 'disabled' : '')).join('')}</div></div>
 <div><b>Horizontal distance multiplier</b><div class="actions">${[0.25, 0.5, 1, 2, 4].map((k) => btn(k + '×', 'vScale:' + k, 'chip ' + (k === v.scale ? 'active' : ''))).join('')}</div></div>
 <div class="info"><b>Validation · ${score} / 8 correct</b><p>${old ? 'Saved run · ' + datasets[old.set].label + ' · ' + visionScore(old) + '/8' : 'Try changing k. Can you improve the score without moving a point?'}</p></div>
 <details><summary>Inspect validation errors</summary><table class="numbers"><thead><tr><th>(X,Y)</th><th>Actual</th><th>Predicted</th></tr></thead><tbody>${datasets[
   v.set
 ].test
   .map(([x, y, t]) => {
     const g = predict(v, x, y).label;
     return `<tr><td>${x}, ${y}</td><td>${t ? 'Square' : 'Circle'}</td><td>${t === g ? '✓' : '×'} ${g ? 'Square' : 'Circle'}</td></tr>`;
   })
   .join('')}</tbody></table></details>
 <div class="actions">${btn(old ? 'Replace saved run' : 'Save run', 'vSave', 'primary')}${old ? btn('Restore saved', 'visionRestore') : ''}${btn('Reset dataset', 'vReset', 'link')}</div></div>
 <details class="panel"><summary>How this model learns</summary><p>Training stores your examples. To classify a new point, scale the x difference, square it and add the squared y difference. Rank the points by that distance, then vote among the closest k. Equal distances use insertion order. A small k can follow isolated errors. A large k can erase local structure.</p><p>The eight validation points stay out of training. Tuning repeatedly against them can still overfit. These synthetic examples illustrate behavior, not real-world accuracy.</p></details>
 </div></div></section>`;
}
function persistField() {
  const s = db.expeditions[missionID];
  s.time = Date.now();
  save();
}
function launchMission(id) {
  missionID = Number(id);
  db.expeditions ??= {};
  db.expeditions[missionID] ??= freshField();
  persistField();
}
function visionCommand(a, id) {
  const v = (db.vision ??= makeVision());
  if (a === 'vTool') v.tool = id;
  if (a === 'vK') v.k = Number(id);
  if (a === 'vScale') v.scale = Number(id);
  if (a === 'vSave') {
    db.visionBest = structuredClone(v);
    toast('Classifier saved to portfolio');
  }
  if (a === 'visionRestore' && db.visionBest) {
    if (
      JSON.stringify(v) !== JSON.stringify(db.visionBest) &&
      !confirm('Replace your working model with the saved run?')
    )
      return;
    db.vision = structuredClone(db.visionBest);
  }
  if (a === 'vReset' || a === 'vSet') {
    if (a === 'vSet' && +id === v.set) return;
    if (
      JSON.stringify(v.points) !== JSON.stringify(datasets[v.set].points) &&
      !confirm('Replace your edited training points with a fresh dataset?')
    )
      return;
    db.vision = makeVision(a === 'vReset' ? v.set : +id);
  }
  save();
  show('Vision', page !== 'Vision');
}
function campusAction(a, id) {
  if (a === 'Missions') {
    fieldFilter = 'All';
    show('Missions');
    return true;
  }
  if (a === 'fieldFilter') {
    fieldFilter = fieldTags[id];
    show('Missions', false);
    return true;
  }
  if (['Vision', 'vTool', 'vK', 'vScale', 'vSave', 'visionRestore', 'vSet', 'vReset'].includes(a)) {
    visionCommand(a, id);
    return true;
  }
  if (a === 'mission' || a === 'fieldReport') {
    launchMission(id);
    show(a === 'mission' ? 'Mission' : 'Report');
    return true;
  }
  if (!['Mission', 'Design', 'Report', 'Problem'].includes(page)) return false;
  const s = fieldState(),
    t = s.skills[s.turn];
  let target = 'Problem';
  switch (a) {
    case 'Report':
    case 'Design':
      target = a;
      break;
    case 'fieldTask':
      s.turn = +id;
      fieldAdvance(s.skills[s.turn]);
      break;
    case 'fieldNext':
      fieldAdvance(t);
      if (fieldCredit(s) === 12) target = 'Mission';
      else {
        s.turn = nextProblem(s);
        fieldAdvance(s.skills[s.turn]);
      }
      break;
    case 'fieldAgain':
      fieldAdvance(t);
      break;
    case 'fieldHint':
      t.help = true;
      break;
    case 'fieldReveal':
      if (t.state === 'open') {
        t.miss++;
        t.state = 'revealed';
      }
      break;
    default:
      return false;
  }
  persistField();
  show(target, a !== 'fieldHint');
  return true;
}
function editVision(x, y) {
  const warn = editPoint(db.vision, x, y);
  if (warn) {
    toast(warn);
    return;
  }
  save();
  show('Vision', false);
}
document.addEventListener('click', (e) => {
  if (page === 'Design' && e.target.closest('#mapField svg')) {
    const r = $('#mapField svg').getBoundingClientRect(),
      x = Math.round((((e.clientX - r.left) * 460) / r.width - 56) / 33),
      y = Math.round((343 - ((e.clientY - r.top) * 400) / r.height) / 29);
    if (x > 0 && x <= 10 && y > 0 && y <= 10) {
      [x, y].forEach((v, i) => {
        const bar = $('[data-design="' + i + '"]');
        bar.value = v;
        bar.dispatchEvent(new Event('input', { bubbles: true }));
      });
    }
    return;
  }
  if (page !== 'Vision' || !e.target.closest('#classifier')) return;
  const rect = $('#classifier').getBoundingClientRect(),
    x = Math.round((((e.clientX - rect.left) * 500) / rect.width - 51) / 40),
    y = Math.round((445 - ((e.clientY - rect.top) * 500) / rect.height) / 40);
  if (x >= 0 && x <= 10 && y >= 0 && y <= 10) editVision(x, y);
});
document.addEventListener('input', (e) => {
  if (page !== 'Design') return;
  const s = fieldState(),
    i = e.target.dataset.design;
  if (i !== undefined) {
    s.settings[i] = Number(e.target.value);
    $('#readingF' + i).textContent = s.settings[i];
    $('#mapField').innerHTML = designChart(missionID, s.settings);
    $('#fieldGauges').innerHTML = measures(missionID, s.settings);
  } else if (e.target.id === 'fieldMemo') s.memo = e.target.value;
  else return;
  $('#designStatus').textContent = '';
  persistField();
});
document.addEventListener('submit', (e) => {
  const f = e.target,
    d = Object.fromEntries(new FormData(f));
  if (f.id === 'vCoord') {
    editVision(+d.x, +d.y);
    return;
  }
  const s = fieldState();
  if (f.id === 'fieldSolve') {
    const raw = d.amount.trim().replace('−', '-');
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)) {
      $('#fieldError').textContent = 'Enter digits with a decimal point if needed. Leave out units.';
      return;
    }
    if (fieldCheck(missionID, s.turn, s.skills[s.turn], Number(raw))) {
      persistField();
      show('Problem');
    }
  }
  if (f.id === 'fieldBuild') {
    const r = evaluateDesign(missionID, ...s.settings),
      p = fields[missionID].project;
    if (!r.ok || s.memo.trim().length < 10) {
      $('#designStatus').textContent = !r.ok
        ? r.cost > p.limit
          ? 'Over budget by ' + rounded(r.cost - p.limit) + '. Try reducing one input.'
          : 'Short by ' + rounded(p.target - r.result) + '. Look for a setting with more output.'
        : 'Write at least 10 characters about what worked.';
      return;
    }
    s.saved = { time: Date.now(), memo: s.memo, settings: [...s.settings] };
    persistField();
    show('Report');
    toast('Design saved to portfolio');
  }
});
