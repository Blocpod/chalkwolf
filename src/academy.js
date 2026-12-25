const collegesInfo = {
  ai: {
    tag: 'AI',
    line: 'From rules and evidence to agents and assurance',
    bridge: 'ailit',
    extra: 'reasoning',
    reading: ['Berkeley · Introduction to AI', 'https://inst.eecs.berkeley.edu/~cs188/textbook/'],
    lab: 'project:agents',
    projects: [
      'Design a school information assistant that cites its sources. Test five questions, including a contradiction and a missing fact.',
      'Plan routes through a museum with locked rooms. Compare breadth-first, uniform-cost and heuristic search on the same map.',
      'Create an evidence finder for ten short documents. Compare keyword retrieval with a hand-ranked semantic shortlist and analyze one disagreement.',
      'Specify a retrieval assistant with two tools. Trace a correct request, an ambiguous request and a failed call through approval and recovery.',
      'Audit a preference-based planner. Separate a genuine improvement from a scoring shortcut and propose a controlled comparison.',
      'Design an evaluation for a long-context, tool-using agent. Match inference budgets, vary evidence position, simulate ambiguous operation outcomes and argue for a bounded deployment decision.',
    ],
  },
  ml: {
    tag: 'ML',
    line: 'From a first dataset to reproducible model research',
    bridge: 'algebra',
    extra: 'ml',
    reading: ['Dive into Deep Learning', 'https://d2l.ai/'],
    lab: 'Network',
    projects: [
      'Create a 20-row dataset for predicting a journey time. Reserve a test set, inspect outliers and compare predictions with a constant baseline.',
      'Fit a line to five points. Trace one gradient step by hand, compare two rates and explain what the validation predictions show.',
      'Compare a tree, a nearest-neighbor rule and a linear model on one small dataset. Separate preprocessing from evaluation.',
      'Compare a linear model with two hidden-layer widths on XOR. Record losses at fixed epochs and explain how the training set limits your conclusion.',
      'Design a forecasting evaluation with missing data and distribution shift. Compare point accuracy, calibration and interval coverage across time.',
      'Reproduce a model comparison with a matched baseline, seed variation, memory budget, ablations and a documented negative result. Provide a precise replication procedure.',
    ],
  },
  ee: {
    tag: 'EE',
    line: 'From electrical quantities to mixed-signal verification',
    bridge: 'numbers',
    extra: 'circuits',
    reading: [
      'MIT · Circuits and Electronics',
      'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/',
    ],
    lab: 'project:circuits',
    projects: [
      'Model a DC indicator board with three ideal resistive loads. Predict all branch currents and reconcile supplied and dissipated power.',
      'Reduce a resistor network to a source equivalent and verify it by nodal analysis under two simulated load values.',
      'Specify a simulated sensor filter with a target cutoff. Plot amplitude at three frequencies and estimate settling time.',
      'Design a virtual acquisition chain. Justify gain, sampling rate, bit depth and conversion time against an explicit input range.',
      'Trace a signal from a sampled sensor through digital filtering and feedback. Analyze quantization, delay, bandwidth and a resonance.',
      'Prepare a verification package for a simulated mixed-signal subsystem. Derive error and timing budgets, compare worst-case with statistical limits and document a failing corner.',
    ],
  },
  robot: {
    tag: 'Robotics',
    line: 'From wheels and sensors to autonomous systems',
    bridge: 'motion',
    extra: 'control',
    reading: [
      'Modern Robotics · Companion resources',
      'https://modernrobotics.northwestern.edu/nu-gm-book-resource/',
    ],
    lab: 'project:control',
    projects: [
      'Draw and simulate a rover that detects a marker, stops and resumes. Specify states and test two initial positions.',
      'Simulate differential-drive tracking with a biased sensor. Compare open-loop commands with feedback and document the calibration.',
      'Plan a path through a map with a narrow opening. Include body clearance, odometry drift and timed waypoints.',
      'Build a simulated localization study with two ambiguous landmarks. Compare a single Gaussian estimate with a multimodal particle belief.',
      'Plan two robots sharing one corridor. Include communication latency, replanning, task assignment and an infeasible scenario.',
      'Defend an autonomous navigation design under uncertain sensing and contact. Combine localization, control, domain variation and monitoring. Include failed runs and explicit limits on transfer.',
    ],
  },
  code: {
    tag: 'Code',
    line: 'From your first Python program to distributed systems',
    bridge: 'numbers',
    extra: 'webdev',
    reading: ['Python · Official tutorial', 'https://docs.python.org/3/tutorial/'],
    lab: 'project:webdev',
    projects: [
      'Write a Python quiz that checks three answers, gives feedback and prints a total. Trace a correct, incorrect and empty response.',
      'Create a small file-backed inventory program. Handle malformed records, write boundary tests and document a sequence of commits.',
      'Implement a search over a catalog and compare two data structures. Justify complexity and verify duplicate handling.',
      'Design an accessible web client with a typed service contract. Trace concurrent requests and make error states recoverable.',
      'Design a queue-backed catalog service. Analyze duplicate deliveries, stale caches and concurrent edits under explicit transaction assumptions.',
      'Specify a distributed course platform. Prove one queue invariant, model capacity under bursts and defend a migration plan with measurable rollback criteria.',
    ],
  },
};
const criteria = [
  [
    'I labeled the parts in plain language.',
    'I worked through one example.',
    'I checked a different input.',
  ],
  [
    'I stated assumptions and units.',
    'I showed each step and result.',
    'I checked a boundary condition.',
  ],
  ['I compared two approaches.', 'I used the same inputs for both.', 'I explained a disagreement.'],
  [
    'I justified the design against constraints.',
    'I recorded reproducible evidence.',
    'I tested an unfavorable case.',
  ],
  [
    'I quantified a tradeoff.',
    'I analyzed a failure mechanism.',
    'I proposed a discriminating follow-up test.',
  ],
  [
    'I documented assumptions and alternatives.',
    'I tested the claim against a counterexample or baseline.',
    'I identified uncertainty and a condition for rejecting the design.',
  ],
];
const schoolKeys = Object.keys(colleges);
const schoolId = (k, n) => 'school-' + k + '-' + pad(n + 1);
const listSchool = (k) => Array.from({ length: 48 }, (_, i) => schoolId(k, i));
const schoolDone = (id) => db.paths[id]?.done?.length === 4;
const collegeArt = (k) =>
  `<span class="collegeArt schoolArt${schoolKeys.indexOf(k)}" aria-hidden="true"></span>`;
const isCourse = (id) => built[id]?.school;
let faculty = 'ai',
  year = 0,
  bookId = '',
  catalogPage = 0,
  catalogQuery = '',
  catalogLevel = 'All',
  drillTurn = 6;
function facultyCards() {
  return `<div class="row topline"><h2>Explore the curriculum</h2>${btn('All 264 subjects ' + icon('arrow'), 'Subjects', '')}</div><div class="collegeGrid">${[
    ...schoolKeys,
    'general',
  ]
    .map((k, i) => {
      const d = collegesInfo[k],
        num = i === 5 ? 24 : 48;
      return btn(
        `<span class="collegeArt schoolArt${i}"></span><span class="facInfo"><span class="eyebrow">${num} subjects</span><strong>${colleges[k] || 'General studies'}</strong><small>${d?.line || 'Math, science, language and other foundations'}</small></span>`,
        d ? 'faculty:' + k : 'generalStudies',
        'facTile',
      );
    })
    .join('')}</div>`;
}
const catalogItems = () => [...order, ...Object.keys(db.packs)];
const domains = () => ['all', ...new Set(catalogItems().map((i) => packs[i].domain || 'Other'))];
function catalogResults() {
  const words = catalogQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const ids = catalogItems().filter((id) => {
    const p = packs[id],
      school = isCourse(id);
    if (tab === 'general' && school) return false;
    if (!['all', 'general'].includes(tab) && (p.domain || 'Other') !== tab) return false;
    if (catalogLevel !== 'All' && (!school || p.level !== catalogLevel)) return false;
    const text = [
      p.title,
      p.domain,
      school && collegesInfo[school].tag,
      p.description,
      aliases[id] || '',
      ...p.competencies.map((c) => c.title),
    ]
      .join(' ')
      .toLowerCase();
    return words.every((w) => text.includes(w));
  });
  const per = 24,
    pages = Math.ceil(ids.length / per);
  catalogPage = Math.min(catalogPage, Math.max(pages - 1, 0));
  const pager = `<div class="row catpage"><b>${ids.length} ${ids.length === 1 ? 'subject' : 'subjects'}</b>${pages > 1 ? `<div class="actions">${btn('←', 'catBack', 'chip', 'aria-label="Previous page" ' + (!catalogPage ? 'disabled' : ''))} Page ${catalogPage + 1} / ${pages} ${btn('→', 'catForward', 'chip', 'aria-label="Next page" ' + (catalogPage === pages - 1 ? 'disabled' : ''))}</div>` : ''}</div>`;
  return (
    pager +
    (ids.length
      ? `<div class="catlist ${catalogMode}">${ids
          .slice(catalogPage * per, (catalogPage + 1) * per)
          .map((id) => {
            const p = packs[id],
              school = isCourse(id);
            return btn(
              `${cover(id)}<span class="catLabel"><small>${esc(p.domain || 'Other')} · ${school ? p.level : p.competencies.length + ' skills'}</small><strong>${title(p)}</strong></span>${icon('open')}`,
              (school ? 'book:' : 'pick:') + id,
              'catItem',
            );
          })
          .join('')}</div>` + (pages > 1 ? pager : '')
      : `<p>No matches with these filters.</p>${btn('Clear filters', 'Subjects')}`)
  );
}
function degreePage() {
  const d = collegesInfo[faculty],
    ids = listSchool(faculty),
    done = ids.filter(schoolDone).length,
    block = ids.slice(year * 8, year * 8 + 8),
    next = block.find((i) => !schoolDone(i)),
    cap = 'cap-' + faculty + '-' + year;
  return `<section class="college stack"><div class="row">${btn('← Discover', 'Discover', 'link')}<select aria-label="Select field" id="degreePick">${schoolKeys.map((k) => `<option value="${k}" ${faculty === k ? 'selected' : ''}>${colleges[k]}</option>`).join('')}</select></div>
 <div class="facHead"><div class="stack"><div class="eyebrow">48 subjects · 6 levels · 6 capstones</div><h1>${colleges[faculty]}</h1><p>${d.line}.</p><div class="facMeter"><progress max="48" value="${done}" aria-label="Completed subjects"></progress><b>${done} / 48 complete</b></div></div>${collegeArt(faculty)}</div>
 <div class="termBar">${tiers.map((t, i) => btn(pad(i + 1) + ' &nbsp;' + t, 'year:' + i, year === i ? 'current' : '', 'aria-pressed="' + (year === i) + '"')).join('')}</div>
 <div class="row"><h2>${tiers[year]}</h2>${next ? primary(db.paths[next] ? 'Resume subject' : 'Start this level', 'pick:' + next) : primary('Open capstone', 'brief:' + cap)}</div>
 <div class="courseRows">${block
   .map((id) => {
     const p = packs[id];
     return btn(
       `<span class="stepNumber">${pad(p.rank + 1)}</span><span><strong>${p.title}</strong><small>${p.competencies
         .slice(0, 3)
         .map((c) => esc(c.title))
         .join(
           ' · ',
         )}</small></span><span class="bookStatus">${schoolDone(id) ? '✓' : db.paths[id] ? db.paths[id].done.length + '/4' : icon('open')}</span>`,
       'book:' + id,
       'subjectLine',
     );
   })
   .join('')}</div>
 <article class="panel stack capstone"><span class="eyebrow">Level project · ${tiers[year]}</span><h3>${esc(d.projects[year])}</h3><div class="actions">${btn(db.assignments?.[cap] ? 'Continue capstone' : 'Open capstone', 'brief:' + cap, 'primary')}${year < 5 ? btn('Next level ' + icon('arrow'), 'year:' + (year + 1), 'secondary') : ''}</div></article>
 <div class="actions">${btn('Foundation review', 'pick:' + d.bridge)}${btn('Related lab', d.lab)}${btn(d.reading[0] + ' ' + icon('open'), 'reading:' + faculty, 'link')}</div>
 ${faculty === 'ee' || faculty === 'robot' ? '<small>Paper exercises and simulations only. These courses do not qualify learners to build or operate physical equipment.</small>' : ''}
 </section>`;
}
function academicLinks(id) {
  if (!isCourse(id)) return '';
  const p = packs[id];
  return `<div class="actions">${btn(p.domain + ' · ' + p.level, 'degree:' + id, 'link')}${btn('Subject guide', 'book:' + id, 'link') + btn('Assignment', 'brief:' + id, 'link')}</div>`;
}
function bookPage() {
  const p = built[bookId],
    n = p.rank,
    id = p.id;
  return `<section class="college stack title"><div class="row">${btn('← ' + p.domain, 'degree:' + id, 'link')}${btn('All subjects', 'Subjects', 'link')}</div>
 <span class="eyebrow">${p.level} · Subject ${pad(n + 1)} of 48</span><h1>${esc(p.title)}</h1>
 <div class="bookSplit"><article class="stack"><p class="leadBook">${esc(p.insight)}</p>
 <div class="row"><h3>Lesson sequence</h3>${primary(db.paths[id] ? 'Resume' : 'Begin subject', 'pick:' + id)}</div>
 ${p.competencies.map((c, i) => `<details class="panel"><summary>${db.paths[id]?.done.includes(c.id) ? '✓' : pad(i + 1)} &nbsp; ${esc(c.title)}</summary>${lesson(c)}</details>`).join('')}
 <div class="row">${n ? btn('← Previous', 'book:' + schoolId(p.school, n - 1), 'link') : ''}${n < 47 ? btn('Next subject →', 'book:' + schoolId(p.school, n + 1), 'link') : ''}</div></article>
 <aside class="stack">${cover(id)}<article class="panel stack"><span class="eyebrow">Practical assignment</span><h3>${esc(p.project)}</h3>${btn('Open workspace', 'brief:' + id)}${n ? btn('Review first · ' + built[schoolId(p.school, n - 1)].title, 'book:' + schoolId(p.school, n - 1), 'link') : ''}</article>
 <div id="drill" class="panel stack">${drillCard()}</div></aside></div></section>`;
}
function drillCard() {
  const v = worked(built[bookId].calc, drillTurn);
  return `<span class="eyebrow">Extra practice</span><h3>${esc(v.show)}</h3><form id="calcPractice" class="stack"><label>Round to two decimal places<input name="response" type="number" step="any" required></label><button class="secondary">Check calculation</button></form><div id="drillFeedback" role="status"></div>${btn('New numbers', 'drillNew', 'link')}`;
}
let assignmentId = '';
function projectInfo(id) {
  const cap = id.startsWith('cap-'),
    [_, key, l] = id.split('-'),
    p = built[id],
    k = cap ? key : p.school,
    level = cap ? Number(l) : Math.floor(p.rank / 8);
  return {
    k,
    level,
    heading: cap ? colleges[k] + ' · ' + tiers[level] + ' capstone' : p.title,
    goal: cap ? collegesInfo[k].projects[level] : p.project,
    cap,
  };
}
function verifyProjects(data) {
  if (data.assignments === undefined) return;
  if (!data.assignments || typeof data.assignments !== 'object' || Array.isArray(data.assignments))
    throw Error('Bad assignments');
  for (const [id, v] of Object.entries(data.assignments)) {
    if (
      !(
        (Object.hasOwn(built, id) && built[id].school) ||
        /^cap-(ai|ml|ee|code|robot)-[0-5]$/.test(id)
      ) ||
      !v ||
      typeof v.text !== 'string' ||
      v.text.length > 9000 ||
      !Array.isArray(v.flags) ||
      v.flags.length !== 3 ||
      v.flags.some((t) => typeof t !== 'boolean') ||
      !Number.isFinite(v.time)
    )
      throw Error('Bad assignment');
  }
}
const completePaper = (v) => v && v.text.trim().length > 0 && v.flags.every(Boolean);
function paper() {
  const { k, level, heading, goal, cap } = projectInfo(assignmentId),
    s = db.assignments?.[assignmentId];
  return `<section class="slim stack college"><div class="row">${btn('← ' + (cap ? 'Level' : 'Subject guide'), cap ? 'degree:' + schoolId(k, level * 8) : 'book:' + assignmentId, 'link')}${btn('Print / PDF', 'print')}</div><span class="eyebrow">${cap ? 'Capstone' : 'Practical assignment'} · Self-review</span><h2>${esc(heading)}</h2><p class="leadBook">${esc(goal)}</p>
 <label>Work and evidence<textarea id="paperText" maxlength="9000" rows="10" placeholder="Write your approach, calculations or code, then record results and limitations.">${esc(s?.text || '')}</textarea></label><div class="printAnswer">${esc(s?.text || '')}</div>
 ${criteria[level].map((t, i) => `<label class="actions"><input type="checkbox" data-rubric="${i}" ${s?.flags[i] ? 'checked' : ''}>${t}</label>`).join('')}
 <small>Drafts follow your current save settings. Code is stored as text. This workspace does not execute it. Self-review is separate from course credit.</small><div role="status" id="paperState">${completePaper(s) ? 'Self-review complete' : s ? 'Draft' : 'Ready to start'}</div>
 <div class="actions">${btn('My portfolio', 'Portfolio', 'primary')}${btn('Back to level', 'degree:' + schoolId(k, level * 8), 'secondary')}</div></section>`;
}
function paperShelf() {
  const items = Object.entries(db.assignments || {}).sort((a, b) => b[1].time - a[1].time);
  return !items.length
    ? ''
    : `<section class="panel stack"><h3>Assignments and capstones</h3>${items.map(([id, v]) => btn(esc(projectInfo(id).heading) + ' · ' + (completePaper(v) ? 'Self-reviewed' : 'Draft'), 'brief:' + id, 'link')).join('')}</section>`;
}
function collegeAction(a, id) {
  switch (a) {
    case 'reading':
      window.open(collegesInfo[id].reading[1], '_blank', 'noopener,noreferrer');
      break;
    case 'faculty':
      faculty = id;
      year = Math.floor(
        Math.max(
          0,
          listSchool(id).findIndex((i) => !schoolDone(i)),
        ) / 8,
      );
      show('Degree');
      break;
    case 'degree':
      faculty = built[id].school;
      year = Math.floor(built[id].rank / 8);
      show('Degree');
      break;
    case 'year':
      year = Number(id);
      show('Degree');
      break;
    case 'book':
      bookId = id;
      drillTurn = 6;
      show('Book');
      break;
    case 'brief':
      assignmentId = id;
      show('Paper');
      break;
    case 'drillNew':
      drillTurn = 6 + ((drillTurn - 5) % 7);
      $('#drill').innerHTML = drillCard();
      break;
    case 'Subjects':
    case 'generalStudies':
      catalogPage = 0;
      catalogQuery = '';
      catalogLevel = 'All';
      tab = a === 'Subjects' ? 'all' : 'general';
      show('Subjects');
      break;
    case 'viewMode':
      catalogMode = id;
      if ($('.catlist')) $('.catlist').className = 'catlist ' + id;
      for (const b of document.querySelectorAll('.switchView button'))
        b.setAttribute('aria-pressed', b.dataset.do === 'viewMode:' + id);
      break;
    case 'filter':
      tab = id === 'general' ? 'general' : domains()[+id];
      catalogPage = 0;
      show('Subjects', false);
      break;
    case 'catBack':
    case 'catForward':
      catalogPage += a === 'catBack' ? -1 : 1;
      $('#catalogOutput').innerHTML = catalogResults();
      $('#catalogOutput').scrollIntoView();
      break;
    default:
      return false;
  }
  return true;
}
document.addEventListener('input', (e) => {
  if (e.target.id === 'catalogQ') {
    catalogQuery = e.target.value;
    catalogPage = 0;
    $('#catalogOutput').innerHTML = catalogResults();
  }
  if (page === 'Paper' && (e.target.id === 'paperText' || e.target.hasAttribute('data-rubric'))) {
    const s = {
      text: $('#paperText').value,
      flags: [...document.querySelectorAll('[data-rubric]')].map((x) => x.checked),
      time: Date.now(),
    };
    db.assignments ??= {};
    db.assignments[assignmentId] = s;
    $('.printAnswer').textContent = s.text;
    $('#paperState').textContent = completePaper(s) ? 'Self-review complete' : 'Draft';
    save();
  }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'degreePick') collegeAction('faculty', e.target.value);
  if (e.target.id === 'catalogDomain') {
    collegeAction('filter', e.target.value);
    $('#catalogDomain').focus({ preventScroll: true });
  }
  if (e.target.id === 'catalogLevel') {
    catalogLevel = e.target.value;
    catalogPage = 0;
    $('#catalogOutput').innerHTML = catalogResults();
  }
});
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'calcPractice') return;
  const v = worked(built[bookId].calc, drillTurn),
    ok = Math.abs(Number(e.target.elements.response.value) - v.y) < 1e-7;
  $('#drillFeedback').textContent =
    (ok ? 'Correct. ' : 'Check your steps. ') + v.expr + ' ≈ ' + v.y + '. ' + v.tip;
});
