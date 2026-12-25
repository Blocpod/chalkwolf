const $ = (x) => document.querySelector(x),
  main = $('main'),
  modal = $('dialog');
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  );
const btn = (text, act, cls = 'secondary', extra = '') =>
  '<button type="button" class="' + cls + '" data-do="' + act + '" ' + extra + '>' + text + '</button>';
const primary = (text, act) => btn(text + ' ' + icon('arrow'), act, 'primary');
const date = (t) =>
  new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
const key = 'ai-schooling-studio-4',
  blank = () => ({
    version: 3,
    name: '',
    mode: 'general',
    large: false,
    active: null,
    paths: {},
    packs: {},
    notes: [],
    goals: [],
  });
let db = blank(),
  packs = {},
  page = 'Discover',
  chosen = null,
  connected = false,
  ai = false,
  blocked = false,
  tab = 'all',
  searchText = '',
  timer;
const order = [
  'algebra',
  'spanish',
  'space',
  'reading',
  'ailit',
  'webdev',
  'numbers',
  'color',
  'ecology',
  'geo',
  'motion',
  'geometry',
  ...technicalIDs,
  ...Object.keys(built).filter((i) => built[i].school),
];
const titles = [
  'Algebra',
  'Spanish',
  'Space science',
  'Reading skills',
  'AI literacy',
  'Web development',
  'Everyday math',
  'Light & color',
  'Ecology',
  'Geography',
  'Physics',
  'Geometry',
  ...technicalIDs.map((id) => built[id].title),
];
const modes = {
  general: 'General',
  child: 'Young learner',
  teen: 'Teen',
  adult: 'Adult',
  professional: 'Professional',
};
const stage = {
  diag: 'Placement',
  lesson: 'Learn',
  practice: 'Guided practice',
  independent: 'Independent check',
  transfer: 'Apply it',
  result: 'Skill summary',
  review: 'Review',
  complete: 'Path complete',
};
function toast(t) {
  let el = modal.open ? $('#message') : $('#toast');
  el.textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => (el.textContent = ''), 4000);
}
function save() {
  if (account) {
    editNumber++;
    syncNotice();
    return;
  }
  try {
    if (blocked) throw Error();
    localStorage.setItem(key, JSON.stringify(db));
    $('#notice').textContent = '';
  } catch {
    $('#notice').textContent = 'Progress is temporary. Download a backup in Settings before closing.';
  }
}
function checked(p) {
  validatePack(p);
  const v = normalizePack(p);
  validatePack(v);
  for (const k of ['domain', 'description', 'short', 'source'])
    if (v[k] != null && typeof v[k] !== 'string') throw Error('Bad subject metadata');
  return v;
}
function registry(data) {
  const out = Object.create(null);
  for (const p of Object.values(built)) out[p.id] = checked(p);
  for (const [id, p] of Object.entries(data.packs)) {
    if (p.id !== id || out[id]) throw Error('Duplicate subject');
    out[id] = checked(p);
  }
  return out;
}
function restore(data) {
  if (
    !data.paths ||
    Array.isArray(data.paths) ||
    typeof data.paths !== 'object' ||
    !data.packs ||
    Array.isArray(data.packs) ||
    typeof data.packs !== 'object' ||
    data.version !== 3 ||
    typeof data.mode !== 'string' ||
    !Object.hasOwn(modes, data.mode) ||
    typeof data.name !== 'string' ||
    !Array.isArray(data.notes) ||
    !Array.isArray(data.goals) ||
    !data.goals.every((x) => typeof x === 'string')
  )
    throw Error('Invalid backup');
  const lib = registry(data);
  if (data.active !== null && (!validId(data.active) || !Object.hasOwn(data.paths, data.active)))
    throw Error('Invalid active path');
  for (const [id, r] of Object.entries(data.paths)) {
    const p = lib[id],
      skill = (k) => validId(k) && p?.competencies.some((c) => c.id === k);
    if (
      !p ||
      typeof r.step !== 'string' ||
      !Number.isInteger(r.seed) ||
      typeof r.goal !== 'string' ||
      !Number.isFinite(r.hints) ||
      !Number.isFinite(r.ability) ||
      !skill(r.skill) ||
      !Object.hasOwn(stage, r.step) ||
      !Array.isArray(r.done) ||
      !r.done.every(skill) ||
      !Array.isArray(r.probes) ||
      !Array.isArray(r.history) ||
      ![...r.history, ...r.probes].every(
        (a) =>
          skill(a.id) &&
          exams.includes(a.step) &&
          (a.step !== 'review' || p.competencies.find((c) => c.id === a.id).review) &&
          Number.isFinite(a.time) &&
          Number.isFinite(a.hints) &&
          Number.isInteger(a.index),
      ) ||
      !Object.keys(r.reviews).every(
        (k) =>
          skill(k) &&
          fullSet(p.competencies.find((c) => c.id === k)) &&
          Number.isFinite(r.reviews[k].due) &&
          Number.isFinite(r.reviews[k].days),
      ) ||
      (r.paused &&
        (!skill(r.paused.skill) ||
          !['lesson', 'practice', 'independent', 'transfer', 'result', 'complete'].includes(
            r.paused.step,
          ) ||
          !Number.isInteger(r.paused.hints))) ||
      (r.step === 'review' && (!r.paused || !r.reviews[r.skill] || !itemFor(p, r))) ||
      (r.pending &&
        (!exams.includes(r.step) ||
          !Number.isInteger(r.pending.index) ||
          (r.pending.next === 'restore' && !r.paused))) ||
      (r.pending && !['restore', 'lesson', 'transfer', 'result', 'independent'].includes(r.pending.next))
    )
      throw Error('Invalid learning record');
  }
  if (
    data.legacy !== undefined &&
    (!Array.isArray(data.legacy) || !data.legacy.every((v) => typeof v === 'string'))
  )
    throw Error('Invalid prior history');
  if (
    !data.notes.every(
      (n) =>
        typeof n.text === 'string' &&
        typeof n.title === 'string' &&
        validId(n.pack) &&
        !!lib[n.pack] &&
        Number.isFinite(n.time),
    )
  )
    throw Error('Invalid notes');
  verifyProjects(data);
  checkNet(data.net);
  checkNet(data.netSaved);
  validateFieldwork(data);
  validateMix(data, built);
  validWork(data);
  checkDecks(data);
  db = data;
  packs = lib;
  ai = false;
}
packs = registry(db);
try {
  const data = localStorage.getItem(key);
  if (data) restore(JSON.parse(data));
} catch {
  blocked = true;
  save();
}
const path = () => db.paths[db.active],
  pack = () => packs[db.active],
  skill = () => pack().competencies.find((x) => x.id === path().skill);
const title = (p) => titles[order.indexOf(p.id)] || esc(p.title);
const cover = (id, small = false) =>
  built[id]?.school
    ? '<span aria-hidden="true" class="cover schoolCover schoolArt' +
      Object.keys(colleges).indexOf(built[id].school) +
      (small ? ' small' : '') +
      '"></span>'
    : '<span aria-hidden="true" class="cover i' +
      (order.includes(id) ? order.indexOf(id) : 4) +
      (small ? ' small' : '') +
      '"></span>';
const summary = (p, r) => r.done.length + ' of ' + p.competencies.length + ' skills completed';
const draft = (p) =>
  built[p.id]
    ? ''
    : '<div class="bad">Unverified subject. Check this material with a trusted source.' +
      (p.competencies.every(fullSet) ? '' : ' Practice only. Separate checks are missing.') +
      '</div>';
const due = () =>
  Object.entries(db.paths).flatMap(([id, r]) =>
    Object.entries(r.reviews)
      .filter(([, v]) => v.due <= Date.now())
      .map(([k]) => [id, k]),
  );
function dialog(t, s) {
  modal.innerHTML =
    '<div class="stack">' +
    btn(icon('close'), 'close', 'close dialogClose', 'aria-label="Close"') +
    '<h2 id="heading">' +
    esc(t) +
    '</h2>' +
    s +
    '<p role="status" id="message"></p></div>';
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal.querySelector('button').focus({ preventScroll: true });
}
function show(view = page, top = true) {
  window.speechSynthesis?.cancel();
  modal.close();
  page = view;
  chosen = null;
  document.documentElement.style.fontSize = db.large ? '120%' : '100%';
  document.title = 'ChalkWolf · ' + page;
  $('header').innerHTML =
    '<div class="bar">' +
    btn('<img src="@brand@" alt="ChalkWolf" width="196" height="49">', 'Discover', 'brand') +
    '<nav>' +
    ['Discover', 'Today', 'Missions', 'Labs', 'My path', 'Portfolio']
      .map((t) =>
        btn(
          t,
          t,
          page === t ||
            (t === 'Missions' && ['Mission', 'Problem', 'Design', 'Report', 'Vision'].includes(page)) ||
            (['Track', 'Degree', 'Subjects', 'Book', 'Paper', 'Search'].includes(page) &&
              t === 'Discover') ||
            (['Workshop', 'Network'].includes(page) && t === 'Labs') ||
            (page === 'Studio' && t === 'My path')
            ? 'on'
            : '',
        ),
      )
      .join('') +
    '</nav><div class="group">' +
    btn(icon('gear'), 'settings', 'circle', 'aria-label="Settings" title="Settings"') +
    btn(
      db.name ? esc([...db.name][0].toUpperCase()) : icon('user'),
      'profile',
      'circle profile',
      'aria-label="Learner profile" title="Learner profile"',
    ) +
    '</div></div>';
  main.innerHTML = {
    Mix: studyMix,
    MixPrint: mixSheet,
    Mixes: mixLibrary,
    Notes: notes,
    Recall: launchCards,
    Cards: editCards,
    Today: planner,
    Labs: experiments,
    Workshop: workshop,
    Discover: home,
    Track: trackPage,
    Missions: fieldCatalog,
    Mission: missionPage,
    Problem: taskPage,
    Design: fieldDesign,
    Report: fieldReport,
    Network: networkPage,
    Vision: classifierPage,
    'My path': paths,
    Portfolio: portfolio,
    Studio: studio,
    Subjects: catalog,
    Degree: degreePage,
    Book: bookPage,
    Paper: paper,
    Search: results,
  }[page]();
  if (top) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  if (page === 'Studio' && path().step === 'practice' && path().hints && $('#hints')) {
    const h = skill().practice.hints;
    $('#hints').className = 'info';
    $('#hints').textContent = h?.[path().hints - 1] || skill().key || skill().lesson;
  }
  animateMoon();
  const slider = $('#slider');
  if (slider) {
    slider.oninput = drawLab;
    drawLab();
  }
}
const cards = (ids) =>
  '<div class="tiles">' +
  ids
    .map((id) => {
      const p = packs[id],
        r = db.paths[id];
      return btn(
        cover(id) +
          '<span class="caption"><span><b>' +
          title(p) +
          '</b><small>' +
          (r
            ? summary(p, r)
            : p.competencies.length + ' skills · ' + (built[id] ? 'Self-paced' : 'Unverified')) +
          '</small></span><span class="circle">' +
          icon('open') +
          '</span></span>',
        'pick:' + id,
        'card',
      );
    })
    .join('') +
  '</div>';
const search = (val = '') =>
  '<form id="search" class="search">' +
  icon('search') +
  '<input class="query" name="query" aria-label="Learning goal" placeholder="Enter a topic, skill or question" maxlength="240" required value="' +
  esc(val) +
  '"><button class="go" aria-label="Find my path">' +
  icon('arrow') +
  '</button></form>';
const resume = (id, r) =>
  '<div class="panel row resume"><div class="group">' +
  cover(id, true) +
  '<div><small>' +
  title(packs[id]) +
  ' · ' +
  esc(stage[r.step]) +
  '</small><h3>' +
  esc(packs[id].competencies.find((c) => c.id === r.skill).title) +
  '</h3><small>' +
  summary(packs[id], r) +
  '</small></div></div>' +
  primary(r.step === 'complete' ? 'See summary' : 'Continue', 'resume:' + id) +
  '</div>';
function home() {
  return (
    '<section class="hero"><div class="welcome"><h1>What would you<br>love to <em>learn?</em></h1>' +
    search() +
    '<div class="actions">' +
    btn(icon('book') + ' Subjects', 'Subjects', 'chip') +
    btn(icon('mix') + ' Study mixes', 'Mixes', 'chip') +
    btn(icon('notes') + ' My notes', 'Notes', 'chip') +
    btn(icon('spark') + ' AI lab', 'Vision', 'chip') +
    '</div></div><div class="art" aria-hidden="true"></div></section>' +
    launchBar() +
    (due().length
      ? '<div class="row info">' +
        due().length +
        ' ready for review' +
        btn('View reviews', 'My path', 'link') +
        '</div>'
      : '') +
    (path() ? resume(db.active, path()) : '') +
    facultyCards() +
    fieldContinue() +
    fieldHome() +
    trackDoors() +
    '<div class="row topline"><h2>Explore subjects</h2>' +
    btn('View all ' + icon('arrow'), 'Subjects', '') +
    '</div>' +
    '<div class="six">' +
    cards(order.slice(0, 6)) +
    '</div>' +
    launchTiles() +
    '<div class="row topline"><h2>More to explore</h2>' +
    btn('Surprise me', 'surprise', 'chip') +
    '</div>' +
    cards(order.slice(6, 12))
  );
}
const head = (a, t) =>
  '<div class="title stack"><span class="eyebrow">' + esc(a) + '</span><h1>' + esc(t) + '</h1></div>';
const aliases = {
  reasoning: 'ai artificial intelligence planning reasoning graph search a star algorithms',
  data: 'ai ml machine learning analytics probability statistics datasets classification precision recall threshold',
  ml: 'ai artificial intelligence ml machine learning regression gradients gradient descent train training',
  neural: 'ai ml machine learning deep learning neural networks perceptron relu backpropagation xor',
  language:
    'ai ml machine learning llm llms language models genai generative transformer transformers gpt chatgpt rag embeddings',
  agents:
    'ai artificial intelligence agentic agents automation tools orchestration evaluation workflows',
  circuits:
    'electrical engineering electricity electronics circuit circuits watts ohms law ohm current voltage dc resistors',
  networks: 'electrical engineering electricity circuit circuits series parallel ohms kirchhoff divider',
  electronics:
    'electrical engineering electricity electronics capacitors diodes transistors amplifiers opamps rc',
  signals:
    'electrical engineering electricity signal processing ac filters filtering sampling frequencies waves',
  digital: 'electrical engineering computer binary logic registers gates hardware',
  control: 'electrical engineering robotics robot control feedback pid controller systems',
  color: 'art design rgb color colour colors prism rainbow light',
  ecology: 'biology plant animals science ecosystems food chain nature',
  geo: 'maps geography mapping coordinate latitude longitude',
  motion: 'motion speed velocity physics graphs mechanics distance',
  geometry: 'math mathematics triangle rectangle angle area perimeter',
  algebra: 'algebra equations fraction fractions linear variables functions math mathematics',
  numbers:
    'arithmetic count addition subtraction multiply multiplication math mathematics elementary counting',
  reading: 'read literacy letters phonics sound english comprehension',
  spanish: 'español spain language habla',
  space: 'universe astronomy planets stars moon gravity orbit',
  webdev: 'programming website code coding developer html css javascript',
  ailit: 'artificial intelligence chatbot prompts chatgpt machine learning',
};
function walkthrough(eq) {
  if (!eq) return '';
  return (
    '<article class="panel stack"><span class="eyebrow">Equation workshop</span><h2>' +
    esc(searchText) +
    '</h2><p>Keep both sides equal as you isolate x. Try each step before opening it.</p>' +
    eq.steps
      .map(
        (t, i) =>
          '<details class="track"><summary>Step ' + (i + 1) + '</summary>' + esc(t) + '</details>',
      )
      .join('') +
    '</article>'
  );
}
function results() {
  const eq = workEquation(searchText);
  const words = searchText
    .toLowerCase()
    .split(/[^\p{L}0-9]+/u)
    .filter(
      (w) =>
        w.length > 1 &&
        !'how to do can help me want would love learn teach the and about what is with you understand need get my please an in of for from school learning'
          .split(' ')
          .includes(w),
    );
  const score = (t) =>
    words.filter((w) =>
      (' ' + t.toLowerCase().replace(/[^\p{L}0-9]+/gu, ' ') + ' ').includes(' ' + w + ' '),
    ).length;
  const found = Object.values(packs)
    .map((p) => {
      const skills = p.competencies.filter(
        (c) =>
          (eq && p.id === 'algebra' && c.id === 'eq2') ||
          score(
            c.title +
              ' ' +
              c.id +
              ' ' +
              c.title
                .split(' ')
                .map((w) => w + 's')
                .join(' '),
          ),
      );
      return {
        p,
        skills,
        n:
          score(
            p.title +
              ' ' +
              p.id +
              ' ' +
              (aliases[p.id] || '') +
              (isCourse(p.id) ? ' ' + p.domain + ' ' + collegesInfo[p.school].tag : ''),
          ) +
          skills.length +
          ([p.title.toLowerCase(), p.id].includes(searchText.toLowerCase().trim()) ? 20 : 0),
      };
    })
    .filter((x) => x.n)
    .sort((a, b) => b.n - a.n);
  return (
    '<section class="slim stack">' +
    head('Discover', 'Your learning goal') +
    search(searchText) +
    walkthrough(eq) +
    relatedTrack(words) +
    fieldSearch(words) +
    (eq ? '' : mixPreview()) +
    (found.length
      ? '<h3>Related starting points</h3>' +
        (found.length > 24
          ? '<div class="actions">Showing the top 24 of ' +
            found.length +
            ' matches. ' +
            btn('Browse all subjects', 'Subjects', 'chip') +
            '</div>'
          : '') +
        found
          .slice(0, 24)
          .map(
            ({ p, skills }) =>
              '<div class="panel stack"><h2>' +
              title(p) +
              '</h2><p>' +
              esc(p.description) +
              '</p>' +
              (isCourse(p.id)
                ? btn(p.level + ' · Subject guide', 'book:' + p.id, 'chip')
                : cardForLab(p.id)) +
              '<div class="actions">' +
              primary(db.paths[p.id] ? 'Resume' : 'Start a path', 'start:' + p.id) +
              skills
                .map((c) => btn('Quick help · ' + esc(c.title), 'peek:' + p.id + ':' + c.id, 'chip'))
                .join('') +
              '</div></div>',
          )
          .join('')
      : fieldSearch(words) || mixPreview()
        ? ''
        : '<p>No matching lessons are installed. Save this goal, import a subject or connect a tutor to draft a new path.</p>') +
    '<div class="actions">' +
    btn('Create study cards', 'Notes', 'primary') +
    btn('Save goal', 'goal') +
    btn('Import subject', 'import') +
    (online() ? btn('Draft with AI', 'generate') : btn('AI options', 'settings')) +
    '</div></section>'
  );
}
function pick(id, goal) {
  const p = packs[id];
  if (db.paths[id]) return run(id);
  dialog(
    p.title,
    draft(p) +
      '<p>' +
      esc(p.description) +
      (isCourse(id) ? '</p>' + academicLinks(id) + '<p>' : '') +
      '</p><div class="actions">' +
      p.competencies.map((c) => btn(esc(c.title), 'peek:' + id + ':' + c.id, 'chip')).join('') +
      '</div><form id="begin" data-id="' +
      id +
      '" class="stack"><label>My goal<input name="goal" required maxlength="240" value="' +
      esc(goal || p.title) +
      '"></label><label>Starting point<select name="level"><option value="start">Start with the basics</option><option value="some">Find my level · quick check</option><option value="advanced">I know the basics · challenge me</option></select></label><p class="meta">A quick check asks up to four questions. Correct answers let you try independent work first.</p><button class="primary">Begin learning ' +
      icon('arrow') +
      '</button></form>',
  );
}
function run(id) {
  db.active = id;
  save();
  show('Studio');
}
function paths() {
  const list = Object.entries(db.paths);
  return (
    '<section class="slim stack">' +
    head('My path', db.name ? db.name + '’s learning' : 'Your learning') +
    btn('Review my notes', 'Notes', 'secondary') +
    deckList() +
    due()
      .map(
        ([id, k]) =>
          '<div class="row info"><span>Review · ' +
          esc(packs[id].competencies.find((c) => c.id === k).title) +
          '</span>' +
          btn('Review now', 'review:' + id + ':' + k) +
          '</div>',
      )
      .join('') +
    list
      .map(([id, r]) => {
        const p = packs[id];
        return (
          '<div class="panel stack"><div class="row"><h2>' +
          title(p) +
          '</h2>' +
          primary(r.step === 'complete' ? 'Summary' : 'Resume', 'resume:' + id) +
          '</div><p>' +
          esc(r.goal) +
          ' · ' +
          summary(p, r) +
          '</p>' +
          draft(p) +
          cardForLab(id) +
          '<div>' +
          p.competencies
            .map((c) => {
              const complete = r.done.includes(c.id),
                v = r.reviews[c.id];
              const state = complete
                ? v
                  ? (v.ok === false ? 'Revisit' : 'Completed') + ' · Review ' + date(v.due)
                  : 'Practiced'
                : r.skill === c.id
                  ? stage[r.step]
                  : c.prerequisites.every((k) => r.done.includes(k))
                    ? 'Available'
                    : 'After ' +
                      c.prerequisites
                        .filter((k) => !r.done.includes(k))
                        .map((k) => p.competencies.find((x) => x.id === k).title)
                        .join(', ');
              return (
                '<div class="pathrow ' +
                (complete ? 'done' : r.skill === c.id ? 'current' : '') +
                '"><div class="row"><div><b>' +
                esc(c.title) +
                '</b><br><small>' +
                esc(state) +
                '</small></div>' +
                btn('Study notes', 'peek:' + id + ':' + c.id, 'link') +
                '</div></div>'
              );
            })
            .join('') +
          '</div></div>'
        );
      })
      .join('') +
    (!list.length
      ? '<p>Start a subject to build your path. You can switch between subjects at any time.</p>'
      : '') +
    db.goals
      .map(
        (t, i) =>
          '<div class="row info">' +
          btn(esc(t), 'find:' + i, 'link') +
          btn('Remove', 'remove:' + i, 'chip') +
          '</div>',
      )
      .join('') +
    '<div>' +
    primary('Explore subjects', 'Subjects') +
    '</div></section>'
  );
}
function portfolio() {
  const events = Object.entries(db.paths)
    .flatMap(([id, r]) => r.history.map((a) => ({ ...a, pack: id })))
    .sort((a, b) => b.time - a.time);
  return (
    '<section class="slim stack">' +
    head('Portfolio', 'Your work') +
    '<div class="row"><p>' +
    events.filter((a) => a.ok && ['independent', 'transfer'].includes(a.step)).length +
    ' successful independent answers · ' +
    db.notes.length +
    ' reflections</p>' +
    btn('Print / PDF', 'print') +
    '</div>' +
    (db.mixes?.length ? btn('Study mixes · ' + db.mixes.length, 'Mixes') : '') +
    (db.netSaved ? btn('Saved neural network · ' + gates[db.netSaved.gate], 'loadNet') : '') +
    paperShelf() +
    missionShelf() +
    shelf() +
    (path()
      ? '<form class="panel stack" id="reflect"><h3>Reflect on ' +
        esc(skill().title) +
        '</h3><textarea name="text" required maxlength="3000" aria-label="Reflection" placeholder="Explain it in your own words. Where could you use it?"></textarea><div><button class="primary">Save reflection</button></div></form>'
      : '<p>Complete an activity to start collecting work here.</p>') +
    db.notes
      .map(
        (n, i) =>
          '<article class="panel stack"><div class="row"><strong>' +
          esc(n.title) +
          '</strong><small>' +
          date(n.time) +
          '</small></div><div style="white-space:pre-line">' +
          esc(n.text) +
          '</div><div>' +
          btn('Delete reflection', 'delete:' + i, 'link') +
          '</div></article>',
      )
      .join('') +
    (db.legacy?.length
      ? '<details><summary>Previous edition · archived activity</summary>' +
        db.legacy.map((t) => '<p>' + esc(t) + '</p>').join('') +
        '</details>'
      : '') +
    (events.length ? '<h2>Learning record</h2>' : '') +
    events
      .map((a) => {
        const c = packs[a.pack].competencies.find((c) => c.id === a.id),
          x = c[a.step] || c.diag;
        return (
          '<details class="track"><summary>' +
          esc(c.title) +
          ' · ' +
          stage[a.step] +
          ' · ' +
          (a.ok ? 'Correct' : 'Revisit') +
          '</summary><small>' +
          date(a.time) +
          ' · ' +
          esc(a.hints || 0) +
          ' hints</small><p>' +
          esc(x.q) +
          '</p><b>Your answer</b> ' +
          esc(x.choices[a.index] ?? 'Skipped') +
          '</details>'
        );
      })
      .join('') +
    (events.length ? '' : primary('Find a subject', 'Subjects')) +
    '</section>'
  );
}
const mini = {
  num: ['Estimation lab', 'Number of groups', 1, 10, 4],
  frac: ['Equal pieces', 'Quarters', 1, 8, 3],
  neg: ['Number line', 'Starting value', -9, 9, -3],
  ops: ['Undo multiplication', 'Starting value', 1, 9, 3],
  eq1: ['Balance both sides', 'Add to both sides', 1, 9, 2],
  eq2: ['Balance both sides', 'Add to both sides', 1, 9, 2],
  count: ['Counting lab', 'Number of dots', 1, 10, 3],
  add: ['Join two groups', 'Add dots', 1, 7, 2],
  take: ['Take away', 'Remove dots', 1, 7, 2],
  greet: ['Time of day', 'Hour', 7, 22, 9],
  gravity: ['Gravity lab', 'Distance from Earth’s center in Earth radii', 1, 6, 2],
  orbit: ['Orbit lab', 'Position in a circular orbit', 0, 360, 45],
  moon: ['Moon phases', 'Days since new Moon', 0, 29, 7],
  sounds: ['Listen to the start', 'Word pair', 1, 4, 1],
  html: ['HTML elements', 'Element', 1, 4, 1],
  what: ['Predict the next word', 'Context', 1, 3, 1],
};
const tool = () => (built[db.active] ? (mini[skill().id] ? skill().id : db.active) : '');
const labs = {
  ...mini,
  algebra: ['Function explorer', 'Input x', -5, 5, 2],
  numbers: ['Build equal groups', 'Number of pairs', 1, 8, 3],
  space: ['Earth in motion', 'Hours since noon', 0, 24, 4],
  webdev: ['Responsive layout', 'Available width in pixels', 160, 600, 420],
  reading: ['Listen for a rhyme', 'Word pair', 1, 4, 1],
  spanish: ['Build a sentence', 'Speaker', 1, 3, 1],
  ailit: ['Look beyond the average', 'Group B correct answers out of 10', 0, 10, 6],
};
function lab() {
  const a = labs[tool()];
  if (!a) return '';
  return (
    '<div class="lab stack"><h3>' +
    a[0] +
    '</h3><div id="scene"></div><label>' +
    a[1] +
    '<input type="range" id="slider" min="' +
    a[2] +
    '" max="' +
    a[3] +
    '" value="' +
    a[4] +
    '"></label><output id="out" for="slider"></output></div>'
  );
}
function drawLab() {
  const x = Number($('#slider').value),
    view = (s) => '<svg class="diagram" aria-hidden="true" viewBox="0 0 300 140">' + s + '</svg>';
  let scene = '',
    t = '';
  switch (tool()) {
    case 'num':
      t = '49 × ' + x + ' = ' + 49 * x + '. Estimate with 50 × ' + x + ' = ' + 50 * x + '.';
      break;
    case 'frac':
      scene =
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">' +
        Array.from(
          { length: 8 },
          (_, i) => '<div style="height:26px;background:' + (i < x ? '#345480' : 'white') + '"></div>',
        ).join('') +
        '</div>';
      t = x + ' / 4 = ' + x / 4 + ' wholes';
      break;
    case 'ops':
      t = x + ' × 3 = ' + x * 3 + ' and ' + x * 3 + ' ÷ 3 = ' + x;
      break;
    case 'eq1':
    case 'eq2':
      t = 'Start with 2x = 8. Now 2x + ' + x + ' = ' + (8 + x) + '. Still x = 4.';
      break;
    case 'neg':
      t = 'Move right 3 from ' + x + ' to reach ' + (x + 3);
      break;
    case 'count':
    case 'add':
    case 'take': {
      const i = tool(),
        n = i === 'add' ? 3 + x : i === 'take' ? 8 - x : x;
      scene = '<div style="font-size:1.6rem;text-align:center">' + '● '.repeat(n) + '</div>';
      t = (i === 'add' ? '3 + ' + x + ' = ' : i === 'take' ? '8 − ' + x + ' = ' : 'Count · ') + n;
      break;
    }
    case 'greet':
      t = x + ':00 · ' + (x < 12 ? 'Buenos días' : x < 20 ? 'Buenas tardes' : 'Buenas noches');
      break;
    case 'gravity':
      t = x + ' Earth radii · about ' + Math.round(100 / (x * x)) + '% of surface gravity';
      break;
    case 'orbit':
      scene = view(
        '<circle cx="150" cy="70" r="54" stroke-dasharray="2 4"/><circle cx="150" cy="70" r="22" fill="#678dcf"/><g transform="rotate(' +
          x +
          ' 150 70)"><path d="M193 70h-17l6 5m-6-5 6-5"/><circle cx="204" cy="70" r="6" fill="#ef6224"/></g>',
      );
      t = x + '° · Gravity points to the center';
      break;
    case 'moon':
      t =
        'Day ' +
        x +
        ' · ' +
        Math.round(50 * (1 - Math.cos((x * 2 * Math.PI) / 29.53))) +
        '% of the disk appears lit';
      break;
    case 'sounds':
      t = [
        '',
        'Sun + sea · Same',
        'Bus + ball · Same',
        'Dot + tap · Different',
        'Cat + kite · Same sound',
      ][x];
      break;
    case 'html':
      t = ['', '<h1> · Main heading', '<nav> · Navigation', '<a href="…"> · Link', '<button> · Action'][
        x
      ];
      break;
    case 'what':
      t = [
        '',
        'The cat sat on the … mat?',
        'The cat sat on the … sofa?',
        'The cat sat on the … floor? Each is possible.',
      ][x];
      break;
    case 'algebra':
      scene = view(
        '<path stroke="#9da8c2" d="M0 70h300M150 0v140"/><path stroke="#29447f" d="M20 124 280 4"/><circle cx="' +
          (150 + x * 26) +
          '" cy="' +
          (64 - x * 12) +
          '" r="6" fill="#f66023"/>',
      );
      t = 'x = ' + x + '  →  2x + 1 = ' + (2 * x + 1);
      break;
    case 'numbers':
      scene =
        '<div style="font-size:1.6rem;text-align:center">' +
        Array(x)
          .fill(
            '<span style="display:inline-block;background:#fff;padding:4px 10px;border-radius:8px;margin:4px">● ●</span>',
          )
          .join('') +
        '</div>';
      t = x + ' × 2 = ' + 2 * x;
      break;
    case 'space':
      const a = (Math.PI * x) / 12;
      scene = view(
        '<circle cx="46" cy="70" r="26" stroke="none" fill="#ef6427"/><path d="M86 48h49M86 70h49M86 92h49" stroke="#ef6427"/><circle cx="210" cy="70" r="57" fill="#22385c" stroke="none"/><path d="M210 13a57 57 0 0 0 0 114Z" fill="#73aada" stroke="none"/><circle cx="' +
          (210 - 54 * Math.cos(a)) +
          '" cy="' +
          (70 + 54 * Math.sin(a)) +
          '" r="6" fill="white"/>',
      );
      t =
        x +
        ' h · ' +
        (x === 6 ? 'Sunset' : x === 18 ? 'Sunrise' : x < 6 || x > 18 ? 'Daylight' : 'Night') +
        ' at the white dot';
      break;
    case 'webdev':
      const n = Math.floor(x / 140);
      scene =
        '<div style="width:' +
        x / 6 +
        '%;display:grid;grid-template-columns:repeat(' +
        n +
        ',1fr);gap:4px">' +
        Array(6).fill('<div style="background:#38517e;height:22px;border-radius:4px"></div>').join('') +
        '</div>';
      t = x + ' px · ' + n + ' columns of at least 140 px without gaps';
      break;
    case 'spanish':
      t = ['', 'Yo hablo · I speak', 'Ella habla · She speaks', 'Nosotros hablamos · We speak'][x];
      break;
    case 'reading':
      t = [
        '',
        'Hat + cat · Rhyme',
        'Fox + box · Rhyme',
        'Cat + car · Different endings',
        'Tree + bee · Rhyme',
      ][x];
      break;
    case 'ailit':
      t =
        '90/90 in A and ' +
        x +
        '/10 in B. Overall ' +
        (90 + x) +
        '%, but group B alone scores ' +
        x * 10 +
        '%.';
      break;
  }
  $('#scene').innerHTML = scene;
  $('#out').textContent = t;
}
function read(text, button) {
  const synth = window.speechSynthesis;
  if (!synth) return toast('No speech service on this device.');
  if (synth.speaking) {
    synth.cancel();
    button.textContent = 'Listen';
    return;
  }
  const local = synth.getVoices().find((v) => v.localService && v.lang.startsWith('en'));
  if (!local) return toast('No local English voice available. Check your device speech settings.');
  const u = new SpeechSynthesisUtterance(text);
  u.voice = local;
  u.rate = db.mode === 'child' ? 0.82 : 0.97;
  u.onend = u.onerror = () => (button.textContent = 'Listen');
  button.textContent = 'Stop reading';
  synth.speak(u);
}
window.speechSynthesis?.getVoices();
function lesson(c, miss = false) {
  return (
    '<div class="stack">' +
    (miss
      ? '<div class="info"><strong>Try another approach</strong><br>' +
        esc(c.practice.hints?.[0] || c.key || c.lesson) +
        '</div>'
      : '') +
    '<p class="bodycopy">' +
    esc(c.lesson) +
    '</p>' +
    (c.example
      ? '<div class="info"><strong>Worked example</strong><br>' + esc(c.example) + '</div>'
      : '') +
    (c.key ? '<p><strong>Remember</strong> · ' + esc(c.key) + '</p>' : '') +
    '</div>'
  );
}
function localSupport(text, c, p) {
  const terms = text
    .toLowerCase()
    .split(/[^\p{L}0-9]+/u)
    .filter(
      (w) =>
        w.length > 2 &&
        ![
          'how',
          'the',
          'why',
          'and',
          'about',
          'can',
          'this',
          'what',
          'please',
          'explain',
          'does',
          'you',
          'that',
        ].includes(w),
    );
  const options = p.competencies.flatMap((x) =>
    [x.example, x.key, x.lesson].filter(Boolean).map((t) => ({
      t,
      x,
      rank: terms.filter((w) => (x.title + ' ' + t).toLowerCase().includes(w)).length,
    })),
  );
  const best = options.sort((a, b) => b.rank - a.rank)[0];
  if (/example|show me/i.test(text) && c.example) return c.example;
  if (!best?.rank)
    return (
      'No close match in these notes. Try asking about ' +
      c.title.toLowerCase() +
      ' or open the key idea.'
    );
  return best.x.title + ' · ' + best.t;
}
function studio() {
  const r = path(),
    p = pack(),
    c = skill(),
    s = r.step,
    x = itemFor(p, r),
    f = r.pending,
    open = ['lesson', 'practice'].includes(s);
  const seq = ['lesson', 'practice', 'independent', 'transfer', 'result'];
  const steps = s === 'diag' ? r.probes.length + 1 : seq.indexOf(s) + 1;
  let content = '',
    aside = '',
    top =
      '<div class="row">' +
      btn('← My path', 'My path', 'link') +
      '<b class="subjectName">' +
      title(p) +
      '</b><span class="meta">' +
      summary(p, r) +
      '</span></div>' +
      draft(p) +
      courseLink(p.id) +
      academicLinks(p.id);
  if (s === 'lesson') {
    content =
      '<h2>' +
      esc(c.title) +
      '</h2>' +
      lesson(c, r.history[0]?.id === c.id && !r.history[0].ok) +
      '<div class="actions">' +
      primary('Try guided practice', 'practice') +
      (!r.history.some((e) => e.id === c.id && e.step !== 'diag') ? btn('Test myself', 'direct') : '') +
      (window.speechSynthesis ? btn('Listen', 'read') : '') +
      '</div>';
    aside = lab() + cardForLab(p.id);
  } else if (s === 'complete' || s === 'result') {
    const v = r.reviews[c.id],
      complete = s === 'complete';
    content =
      '<h2>' +
      (complete ? 'You finished this path.' : esc(c.title)) +
      '</h2><p>' +
      (complete
        ? 'You’ve completed all ' +
          p.competencies.length +
          ' skills in this subject. Revisit your work or start another goal.'
        : v
          ? 'You applied this idea in a different situation. Review it on ' + date(v.due) + '.'
          : 'Practice recorded. This subject lacks separate assessments.') +
      '</p><div class="actions">' +
      (complete
        ? isCourse(p.id)
          ? primary('Return to curriculum', 'degree:' + p.id)
          : technicalIDs.includes(p.id)
            ? primary('Continue track', 'track:' + trackOf(p.id))
            : primary('New goal', 'Discover')
        : primary(route(p, r) ? 'Next skill' : 'Finish path', 'next')) +
      btn('Add a reflection', 'Portfolio') +
      (missions[p.id] ? btn('Take a project challenge', 'project:' + p.id) : '') +
      '</div>';
  } else {
    const options = x.choices.map((v, i) => ({ v, i }));
    let seed = (r.seed || 12345) + r.history.length - (f ? 1 : 0);
    for (let i = options.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      let j = Math.floor((seed / 4294967296) * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    content =
      '<h2>' +
      esc(x.q) +
      '</h2><div class="stack">' +
      options
        .map(({ v, i }, j) =>
          btn(
            '<b>' + String.fromCharCode(65 + j) + '</b> ' + esc(v),
            'select:' + i,
            'choice ' + (f ? (i === x.a ? 'good' : f.index === i ? 'bad' : '') : ''),
            f ? 'disabled' : 'aria-pressed="false"',
          ),
        )
        .join('') +
      '</div>';
    if (f)
      content +=
        '<div role="status" class="' +
        (f.ok ? 'good' : 'bad') +
        '"><b>' +
        (f.ok
          ? 'Correct.'
          : s === 'review'
            ? 'Let’s review this again tomorrow.'
            : 'Let’s work through it again.') +
        '</b> ' +
        esc((isCourse(p.id) && x.explanation) || (f.ok ? c.key : c.example || c.lesson)) +
        '</div><div>' +
        primary(s === 'review' ? 'Back to learning' : f.ok ? 'Continue' : 'Revisit lesson', 'proceed') +
        '</div>';
    else
      content +=
        '<div id="hints" aria-live="polite"></div><div class="actions">' +
        btn('Check answer', 'check', 'primary', 'disabled id="check"') +
        (s === 'practice' ? btn('Give me a hint', 'hint') : btn('I’m unsure', 'unsure')) +
        '</div>';
  }
  const total = s === 'diag' ? Math.min(4, p.competencies.length) : 5;
  if (open && !f)
    aside +=
      '<section class="panel stack"><h3>' +
      icon('spark') +
      ' Study support</h3><p>' +
      {
        child: 'Take it one step at a time. Ask a grown-up if you want help.',
        teen: 'Try explaining the idea to a classmate.',
        professional: 'Where could you apply this at work?',
        adult: 'Try connecting this idea to a daily task.',
        general: 'Try explaining the idea in your own words.',
      }[db.mode] +
      '</p><details><summary>Key idea</summary>' +
      esc(c.key || c.lesson) +
      '</details>' +
      (s === 'practice'
        ? '<details><summary>Revisit the lesson</summary>' + lesson(c) + '</details>'
        : '') +
      (online()
        ? '<form id="ask" class="stack"><div class="actions">' +
          btn('Explain another way', 'rephrase', 'chip') +
          btn('Give me an example', 'example', 'chip') +
          '</div><textarea name="question" required maxlength="600" placeholder="Ask about this lesson" aria-label="Tutor question"></textarea><button class="secondary">Ask AI tutor</button><p id="reply" role="status"></p></form>'
        : '<form class="stack" id="local"><label>Search lesson notes<input name="question" maxlength="180" required placeholder="Ask about this subject"></label><button class="secondary">Find explanation</button><p id="localReply" role="status"></p><small>Built-in notes · Offline</small></form>') +
      '</section>';
  if (!aside)
    aside =
      '<div class="panel stack">' +
      cover(p.id) +
      '<h3>' +
      esc(c.title) +
      '</h3><p>' +
      (s === 'diag'
        ? 'A correct answer lets you try an independent check. You can skip any question.'
        : s === 'result' || s === 'complete'
          ? summary(p, r)
          : 'Try this on your own. Study support returns after the check.') +
      '</p></div>';
  return (
    '<section class="stack title">' +
    top +
    '<div class="split"><article class="panel stack"><span class="eyebrow">' +
    stage[s] +
    (steps ? ' · ' + steps + ' of ' + total : '') +
    '</span>' +
    (steps
      ? '<div class="steps">' +
        Array.from(
          { length: total },
          (_, i) => '<span class="' + (i < steps ? 'filled' : '') + '"></span>',
        ).join('') +
        '</div>'
      : '') +
    content +
    '</article><aside class="stack">' +
    aside +
    '</aside></div></section>'
  );
}
function online() {
  return connected && ai && ['adult', 'professional'].includes(db.mode);
}
function profile() {
  dialog(
    'Learner profile',
    '<form class="stack" id="prefs"><label>Nickname (optional)<input name="name" maxlength="32" value="' +
      esc(db.name) +
      '"></label><label>Learning mode<select name="mode">' +
      Object.entries(modes)
        .map(
          ([k, v]) =>
            '<option value="' + k + '" ' + (k === db.mode ? 'selected' : '') + '>' + v + '</option>',
        )
        .join('') +
      '</select></label><label class="actions"><input type="checkbox" name="large" ' +
      (db.large ? 'checked' : '') +
      '> Larger text</label><small>Guest work stays in this browser. Use local profiles to keep separate records on the optional server.</small><button class="primary">Save preferences</button></form>' +
      btn('Local profiles', 'account', 'link'),
  );
}
function settings() {
  dialog(
    'Settings',
    '<h3>AI tutor</h3><p>' +
      (connected
        ? 'Server configured. Live answers require adult or professional mode and opt-in. Questions, lesson text and counts of attempts, misses and hints, or a draft goal, go to OpenAI. Avoid personal details.'
        : 'Offline lessons and hints are available. To use AI, start the included server with provider access.') +
      '</p>' +
      (connected && ['adult', 'professional'].includes(db.mode)
        ? btn(ai ? 'Turn off AI' : 'Enable AI for this session', 'toggle')
        : '') +
      '<div class="actions">' +
      btn('Local profiles', 'account') +
      btn('Learner profile', 'profile') +
      btn('Check connection', 'connect') +
      '</div><h3>Subjects</h3><div class="actions">' +
      btn('Import subject', 'import') +
      btn('Export subject', 'exportPack') +
      '</div><h3>Local data</h3><p>Backups contain your study history, notes and imported subjects. Keep them private.</p><div class="actions">' +
      btn('Download backup', 'backup') +
      btn('Restore backup', 'restore') +
      btn('Clear local data', 'reset', 'link') +
      '</div>',
  );
}
function download(file, data) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function install(raw) {
  const p = checked(raw);
  if (packs[p.id]) throw Error('This subject ID is already installed.');
  if (JSON.stringify(p).length > 350000) throw Error('Subject is too large.');
  db.packs[p.id] = p;
  packs[p.id] = p;
  save();
  pick(p.id);
}
function upload(kind) {
  const who = account;
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = async () => {
    try {
      const f = input.files[0];
      if (!f) return;
      if (f.size > 6000000) throw Error('File is too large.');
      const data = JSON.parse(await f.text());
      if (who !== account) return;
      if (kind === 'restore') {
        if (
          !confirm(
            data.schema === 2
              ? 'Archive previous activity and start fresh skill checks? This replaces current data.'
              : 'Replace current progress with this backup?',
          )
        )
          return;
        if (data.schema === 2 && Array.isArray(data.evidence)) {
          const prior = blank();
          prior.legacy = data.evidence
            .slice(0, 250)
            .map((e) => [date(e.time), e.compTitle, e.type, e.detail].join(' · '));
          if (data.learner?.goal) prior.goals.push(String(data.learner.goal));
          if (built[data.activePackId] && validId(data.activePackId)) {
            prior.active = data.activePackId;
            const subject = checked(built[prior.active]);
            prior.paths[prior.active] = pathFor(subject, prior.goals[0] || subject.title);
          }
          restore(prior);
        } else restore(data);
        blocked = false;
        save();
        show('Discover');
        toast('Progress restored');
      } else install(data);
    } catch (e) {
      toast('Could not load file. ' + e.message);
    }
  };
  input.click();
}
async function connect() {
  connected = false;
  if (!/^https?:$/.test(location.protocol)) return;
  try {
    const r = await fetch('/api/health', { signal: AbortSignal.timeout(3000) });
    const status = await r.json();
    connected = r.ok && status.ok === true;
    hasStore = r.ok && status.profiles === true;
  } catch {}
}
async function request(endpoint, data) {
  if (!online()) throw Error('AI unavailable');
  const r = await fetch('/api/' + endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, ageMode: db.mode }),
    signal: AbortSignal.timeout(90000),
  });
  if (!r.ok) throw Error('AI unavailable');
  return r.json();
}
document.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target,
    d = Object.fromEntries(new FormData(f));
  if (f.id === 'search' && d.query.trim()) {
    searchText = d.query.trim();
    show('Search');
  }
  if (f.id === 'begin') {
    const p = packs[f.dataset.id];
    db.paths[p.id] = pathFor(p, d.goal.trim() || p.title, d.level);
    run(p.id);
  }
  if (f.id === 'prefs') {
    if (db.mode !== d.mode) ai = false;
    Object.assign(db, { name: d.name.trim(), mode: d.mode, large: !!d.large });
    save();
    show();
    toast('Preferences saved');
  }
  if (f.id === 'reflect' && d.text.trim()) {
    db.notes.unshift({ time: Date.now(), title: skill().title, pack: db.active, text: d.text.trim() });
    save();
    show();
    toast('Reflection saved');
  }
  if (f.id === 'local' && ['lesson', 'practice'].includes(path().step))
    $('#localReply').textContent = localSupport(d.question, skill(), pack());
  if (f.id === 'ask' && online() && ['lesson', 'practice'].includes(path().step)) {
    const el = $('#reply');
    el.textContent = 'Thinking…';
    f.querySelector('button.secondary').disabled = true;
    try {
      const { text } = await request('tutor', {
        question: d.question,
        competency: { title: skill().title, lesson: skill().lesson },
        support: {
          attempts: path().history.filter((x) => x.id === skill().id).length,
          misses: path().history.filter((x) => x.id === skill().id && !x.ok).length,
          hints: path().hints,
        },
        state: path().step,
      });
      el.textContent = text;
    } catch {
      el.textContent = 'The tutor is unavailable. Use the key idea or lesson above.';
    } finally {
      f.querySelector('button.secondary').disabled = false;
    }
  }
});
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-do]');
  if (!b || b.disabled) return;
  const [a, id, k] = b.dataset.do.split(':'),
    r = path();
  if (
    collegeAction(a, id) ||
    netAction(a, id) ||
    mixAction(a, id, b) ||
    campusAction(a, id) ||
    notesAction(a, id, b) ||
    projectAction(a, id)
  )
    return;
  switch (a) {
    case 'Labs':
    case 'Today':
      return show(a);
    case 'minutes':
      db.minutes = +id;
      save();
      return show('Today', false);
    case 'close':
      return modal.close();
    case 'settings':
      return settings();
    case 'profile':
      return profile();
    case 'rephrase':
    case 'example': {
      const f = $('#ask');
      f.querySelector('textarea').value =
        a === 'example'
          ? 'Use a new example and ask me to explain my reasoning.'
          : 'Explain this a different way, using a concrete analogy and one short question.';
      if (!f.querySelector('button.secondary').disabled) f.requestSubmit();
      return;
    }
    case 'connect':
      await connect();
      return settings();
    case 'toggle':
      ai = !ai;
      return settings();
    case 'Discover':
    case 'My path':
    case 'Portfolio':
      tab = 'all';
      return show(a);
    case 'track':
      currentTrack = id;
      return show('Track');
    case 'pick':
      return pick(id);
    case 'start':
      return pick(id, searchText);
    case 'surprise':
      return pick(order[Math.floor(Math.random() * order.length)]);
    case 'goal':
      if (!db.goals.includes(searchText)) db.goals.push(searchText);
      save();
      return show('My path');
    case 'find':
      searchText = db.goals[+id];
      return show('Search');
    case 'remove':
      db.goals.splice(+id, 1);
      save();
      return show();
    case 'peek': {
      const p = packs[id],
        c = p.competencies.find((x) => x.id === k);
      dialog(
        c.title,
        draft(p) + lesson(c) + primary(db.paths[id] ? 'Resume path' : 'View subject', 'pick:' + id),
      );
      return;
    }
    case 'resume':
      return run(id);
    case 'review':
      if (startReview(db.paths[id], k)) run(id);
      else toast('Resume your current check first.');
      return;
    case 'direct':
      if (r.step === 'lesson') r.step = 'independent';
      break;
    case 'read':
      return read([skill().lesson, skill().example, skill().key].filter(Boolean).join(' '), b);
    case 'practice':
      if (r.step === 'lesson') r.step = 'practice';
      break;
    case 'select':
      chosen = +id;
      document
        .querySelectorAll('.choice')
        .forEach((n) => n.setAttribute('aria-pressed', String(n === b)));
      $('#check').disabled = false;
      return;
    case 'hint': {
      const c = skill(),
        h = c.practice.hints?.length ? c.practice.hints : [c.key || c.lesson];
      r.hints = Math.min(r.hints + 1, h.length);
      $('#hints').className = 'info';
      $('#hints').textContent = h[r.hints - 1];
      b.disabled = r.hints === h.length;
      save();
      return;
    }
    case 'check':
    case 'unsure':
      if (!submit(pack(), r, a === 'unsure' ? -1 : chosen)) return;
      break;
    case 'proceed':
      proceed(r);
      break;
    case 'next':
      advance(pack(), r);
      break;
    case 'print':
      return window.print();
    case 'delete':
      if (confirm('Delete this reflection?')) db.notes.splice(+id, 1);
      break;
    case 'import':
    case 'restore':
      return upload(a);
    case 'backup':
      return download('ChalkWolf-backup.json', db);
    case 'exportPack':
      return dialog(
        'Export a subject',
        Object.values(packs)
          .map((p) => btn(esc(p.title), 'savePack:' + p.id))
          .join(''),
      );
    case 'savePack':
      return download(id + '.json', packs[id]);
    case 'reset':
      if (
        confirm('Clear all progress, reflections, saved goals and imported subjects in this version?')
      ) {
        db = blank();
        packs = registry(db);
        ai = false;
        blocked = false;
        searchText = '';
        save();
        show('Discover');
      }
      return;
    case 'generate': {
      const goal = searchText;
      if (!online() || !confirm('Send this goal to OpenAI to draft an unverified practice subject?'))
        return;
      b.disabled = true;
      b.textContent = 'Drafting…';
      try {
        const out = await request('pack/draft', { goal });
        if (b.isConnected && online()) install(out.pack);
      } catch {
        toast('Draft unavailable. Save your goal or import a subject.');
      } finally {
        b.disabled = false;
        b.textContent = 'Draft with AI';
      }
      return;
    }
    default:
      return;
  }
  save();
  show();
});
