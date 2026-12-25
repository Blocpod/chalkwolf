let projectId = 'space',
  stepping = false;
const pad = (x) => String(x).padStart(2, '0');
const activeWork = () => db.experiments?.[projectId];
function startProject(id, level) {
  projectId = id;
  const work = (db.experiments ??= {});
  if (!work[id] || level != null)
    work[id] = {
      level: level ?? 0,
      v: startValues(id),
      tries: 0,
      hint: false,
      checked: false,
      note: '',
    };
  save();
  show('Workshop');
}
let figure = 0;
function orbitalPicture(out) {
  const idx = ++figure;
  const [near, far] = out;
  const scale = 1.35,
    rx = ((near + far) / 2) * scale,
    ry = scale * Math.sqrt(near * far),
    offset = ((near + far - 200) * scale) / 2;
  const cx = 300 - offset;
  const stars = Array.from(
    { length: 156 },
    (_, i) =>
      `<circle cx="${(i * 171.337) % 600}" cy="${(i * i * 3.754) % 360}" r="${i % 10 === 0 ? 1.4 : 0.7}" fill="#fff" opacity="${0.23 + (i % 7) / 10}"/>`,
  ).join('');
  const crater = Array.from(
    { length: 26 },
    (_, i) =>
      `<ellipse cx="${cx + Math.cos(i * 3.7) * (i + 5)}" cy="${180 + Math.sin(i * 3.7) * (i + 5)}" rx="${(i % 5) + 1.5}" ry="${(i % 5) + 1}" fill="#0b2757" opacity=".24"/>`,
  ).join('');
  return `<defs><radialGradient id="sky${idx}"><stop stop-color="#253c6a"/><stop offset="1" stop-color="#0b132b"/></radialGradient><radialGradient id="planet${idx}" cx=".25" cy=".15" r=".9"><stop stop-color="#f6f3d9"/><stop offset=".19" stop-color="#abdbe7"/><stop offset=".52" stop-color="#6b9dda"/><stop offset=".85" stop-color="#284689"/><stop offset="1" stop-color="#132043"/></radialGradient><radialGradient id="moon${idx}" cx=".22" cy=".17" r=".88"><stop stop-color="#fff5cb"/><stop offset=".6" stop-color="#ff8d4c"/><stop offset="1" stop-color="#a93c27"/></radialGradient></defs>
 <rect width="600" height="360" fill="url(#sky${idx})"/>${stars}
 <circle cx="${cx}" cy="180" r="135" fill="none" stroke="#d1dffd" stroke-dasharray="2 7" opacity=".55"/>
 <path d="M${300 - rx} 180H${300 + rx}" stroke="#a2b2d5" opacity=".32" stroke-dasharray="3 5"/>
 <ellipse cx="300" cy="180" rx="${rx}" ry="${ry}" stroke="#c6e6ff" stroke-width="1.7" fill="none"/>
 <circle cx="${cx}" cy="180" r="36" stroke="#abcfff" stroke-opacity=".25" stroke-width="6" fill="url(#planet${idx})"/>${crater}
 <circle cx="${300 - rx}" cy="180" r="4" fill="#bbe7ff"/>
 <g class="satellite" transform="translate(${300 + rx},180)"><circle r="16" fill="#fb8841" opacity=".16"/><circle r="10" fill="url(#moon${idx})"/></g>
 <g fill="#ccd9f4" font-size="11" letter-spacing="1.8"><text x="22" y="30">ORBIT LAB</text><text x="578" y="337" text-anchor="end">TOP VIEW</text></g>`;
}
function animateMoon() {
  const moon = $('#projection .satellite');
  if (
    !moon ||
    page !== 'Workshop' ||
    projectId !== 'space' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    stepping
  )
    return;
  const [n, f] = measure('space', activeWork().level, activeWork().v).output;
  const rx = 0.675 * (n + f),
    ry = 1.35 * Math.sqrt(n * f),
    ecc = (200 - n - f) / (n + f),
    start = performance.now();
  function tick(now) {
    if (!moon.isConnected || stepping) return;
    const mean = (now - start) / 1900 / Math.pow(rx / 135, 1.5);
    let angle = mean;
    for (let i = 0; i < 7; i++) angle = mean + ecc * Math.sin(angle);
    moon.setAttribute(
      'transform',
      'translate(' + (300 + rx * Math.cos(angle)) + ',' + (180 + ry * Math.sin(angle)) + ')',
    );
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function sceneOf(id, w) {
  if (technicalIDs.includes(id) && !missions[id].words) return engineeringScene(id, w);
  const { output, summary } = measure(id, w.level, w.v),
    [a, b] = w.v,
    t = targets[id]?.[w.level],
    m = missions[id];
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const rect = (x, y, width, height, fill, r = 0) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${fill}"/>`;
  const label = (x, y, s, color = '#202835', size = 18) =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" font-weight="600">${s}</text>`;
  const line = (x, y, x2, y2, c = '#aaa', width = 1, dash = '') =>
    `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}"/>`;
  const dot = (x, y, c, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ink = '#234173',
    red = '#d54424',
    paper = '#fbfaf5';
  let s = '';
  if (m.words)
    return `<div class="sequence"><div class="sequenceArt">${cover(id)}</div><div class="wordstream">${w.v.length ? w.v.map((x, i) => btn(esc(m.words[w.level][x]) + ' ×', 'pop:' + i, 'chip')).join(['ecology', 'agents'].includes(id) ? ' → ' : ' ') : '<p>Choose the first piece below.</p>'}</div></div>`;
  switch (id) {
    case 'space':
      s = orbitalPicture(output);
      break;
    case 'color':
      s =
        rect(0, 0, 600, 360, '#f0ede2') +
        rect(24, 26, 268, 238, 'rgb(' + w.v.join(',') + ')', 16) +
        rect(308, 26, 268, 238, 'rgb(' + t.join(',') + ')', 16) +
        label(158, 302, 'Your mix') +
        label(442, 302, 'Target') +
        label(158, 330, w.v.join(' / '), ink, 16) +
        label(442, 330, t.join(' / '), ink, 16);
      break;
    case 'geometry': {
      const d = 25,
        x = 300 - (a * d) / 2,
        y = 174 - (b * d) / 2;
      s =
        rect(0, 0, 600, 360, '#dce8d2') +
        repeat(25, (i) => line(i * d, 0, i * d, 360, '#c5d9bb')) +
        repeat(16, (i) => line(0, i * d, 600, i * d, '#c5d9bb')) +
        rect(x - 5, y - 5, a * d + 10, b * d + 10, ink, 5) +
        repeat(b, (j) =>
          repeat(a, (i) => rect(x + i * d, y + j * d, 24, 24, (i + j) % 2 ? '#fbd9a8' : '#fff4d6', 1)),
        ) +
        label(300, y - 16, a + ' m') +
        label(x - 36, 180, b + ' m');
      break;
    }
    case 'geo': {
      const x = 300 + b * 1.45,
        y = 180 - a * 1.6;
      s =
        rect(0, 0, 600, 360, '#dbeaf0') +
        repeat(13, (i) => line(39 + i * 43.5, 36, 39 + i * 43.5, 324, '#abc8d3')) +
        repeat(7, (i) => line(39, 36 + 48 * i, 561, 36 + 48 * i, '#abc8d3')) +
        line(39, 180, 561, 180, ink, 1.5) +
        line(300, 36, 300, 324, ink, 1.5) +
        label(300, 24, 'N') +
        label(300, 348, 'S') +
        label(19, 186, 'W') +
        label(581, 186, 'E') +
        line(x, 180, x, y, red, 2, '4 4') +
        line(300, y, x, y, red, 2, '4 4') +
        dot(x, y, paper, 11) +
        dot(x, y, red, 7);
      break;
    }
    case 'webdev':
      s =
        rect(0, 0, 600, 360, '#dce8ff') +
        [600, 320]
          .map((width, j) => {
            const ratio = 0.7,
              n = output[j],
              cw = (width - (n - 1) * b) / n,
              x = 300 - (width * ratio) / 2,
              y = 60 + j * 166;
            return (
              label(300, y - 19, width + ' px') +
              rect(x - 9, y - 7, width * ratio + 18, 103, paper, 8) +
              repeat(2 * n, (i) =>
                rect(
                  x + (i % n) * (cw + b) * ratio,
                  y + Math.floor(i / n) * (36 + b * ratio),
                  cw * ratio,
                  36,
                  [ink, '#ff8148', '#5e88d9'][i % 3],
                  3,
                ),
              )
            );
          })
          .join('');
      break;
    case 'algebra':
      s =
        rect(0, 0, 600, 360, '#f0ebe0') +
        repeat(31, (i) => line(20 * i, 0, 20 * i, 360, '#ddd6c7')) +
        repeat(19, (i) => line(0, 20 * i, 600, 20 * i, '#ddd6c7')) +
        line(0, 180, 600, 180, ink, 1.5) +
        line(300, 0, 300, 360, ink, 1.5) +
        line(0, 180 + 300 * t[0] - 20 * t[1], 600, 180 - 300 * t[0] - 20 * t[1], ink, 4, '7 8') +
        line(0, 180 + 300 * a - 20 * b, 600, 180 - 300 * a - 20 * b, red, 3) +
        dot(300, 180 - b * 20, red) +
        label(575, 204, 'x') +
        label(320, 24, 'y') +
        label(130, 336, 'Dashed = target', ink, 16);
      break;
    case 'motion': {
      const y = (n) => 310 - n * 2.65;
      s =
        rect(0, 0, 600, 360, '#fbefe6') +
        repeat(
          6,
          (i) =>
            line(55, y(i * 20), 550, y(i * 20), '#d5bfb4') + label(28, y(i * 20) + 5, i * 20, ink, 14),
        ) +
        line(55, 310, 255, y(output[0]), ink, 5) +
        line(255, y(output[0]), 555, y(output[1]), red, 5) +
        dot(255, y(t[0]), '#d5442466', 12) +
        dot(555, y(t[1]), '#d5442466', 12) +
        dot(255, y(output[0]), ink) +
        dot(555, y(output[1]), red) +
        label(255, 340, '4 s') +
        label(555, 340, '10 s') +
        label(101, 25, 'Distance (m)', ink, 16);
      break;
    }
    case 'numbers':
      s =
        rect(0, 0, 600, 360, '#ffe8cc') +
        repeat(
          a,
          (i) =>
            rect(54, 26 + i * 52, 492, 46, paper, 10) +
            repeat(b, (j) => dot(84 + j * 48, 49 + i * 52, j % 2 ? red : ink, 15)),
        );
      break;
    case 'ailit':
      s =
        rect(0, 0, 600, 360, '#eeeafb') +
        repeat(100, (i) =>
          rect(
            125 + (i % 10) * 28,
            31 + Math.floor(i / 10) * 30,
            23,
            23,
            i < 90 ? (i < a ? ink : '#c6c3d3') : i - 90 < b ? red : '#c6c3d3',
            6,
          ),
        ) +
        label(475, 159, 'A · ' + a + '/90', ink) +
        label(475, 318, 'B · ' + b + '/10', red);
      break;
  }
  return `<svg class="canvas" role="img" aria-label="${esc(summary)}" viewBox="0 0 600 360">${s}</svg>`;
}
function experiments() {
  const ids = [
    ...technicalIDs,
    'space',
    'color',
    'geometry',
    'spanish',
    'motion',
    'geo',
    'algebra',
    'reading',
    'ecology',
    'numbers',
    'webdev',
    'ailit',
  ];
  return `<section class="stack title"><div class="row"><h1>Project labs</h1><p>24 project labs · 72 challenges</p></div><div class="actions">${btn('Neural playground', 'Network', 'secondary') + btn('Train a classifier ' + icon('arrow'), 'Vision', 'secondary') + btn('Mission designs', 'Missions', 'chip')}${trackLinks()}</div>
 <div class="labfeature"><div class="story"><div class="eyebrow">Featured experiment</div><h2>Can a line learn?</h2><p>Train on five points. Test the fit on two unseen examples. Explore how far one update can move a prediction.</p>${primary('Train a model', 'project:ml')}</div><div>${sceneOf('ml', { level: 0, v: [8, 3] })}</div></div>
 <div class="tiles">${ids
   .map((id) => {
     const count = (db.gallery || []).filter((z) => z.id === id).length;
     return btn(
       cover(id) +
         `<span class="caption"><span><small>${title(packs[id])} · ${count} of 3</small><b>${missions[id].name}</b></span><span class="circle">${icon('open')}</span></span>`,
       'project:' + id,
       'card',
     );
   })
   .join('')}</div></section>`;
}
function workshop() {
  const id = projectId,
    m = missions[id],
    w = activeWork(),
    res = measure(id, w.level, w.v),
    list = m.words?.[w.level],
    success = w.checked && res.ok;
  const controls = list
    ? `<div class="actions">${list
        .map((x, i) => i)
        .sort((a, b) => ((a + 2) % list.length) - ((b + 2) % list.length))
        .map((i) => btn(esc(list[i]), 'push:' + i, 'secondary', w.v.includes(i) ? 'disabled' : ''))
        .join('')}</div>`
    : m.controls
        .map(
          ([text, min, max, _, step, unit], i) =>
            `<label><span class="row">${text.replace(' × 100', '')}<span id="meter${i}">${meterValue(id, i, w.v[i])}</span></span><input type="range" data-meter="${i}" min="${min}" max="${max}" step="${step}" value="${w.v[i]}"></label>`,
        )
        .join('');
  return `<section class="stack title">
 <div class="row">${btn('← All labs', 'Labs', 'link')}<span class="eyebrow">${title(packs[id])} / ${m.type}</span></div>
 <div class="row"><h2>${m.name}</h2><div class="actions">${[0, 1, 2].map((l) => btn((db.gallery?.some((a) => a.id === id && a.level === l) ? '✓ ' : '') + pad(l + 1), 'level:' + l, 'chip ' + (l === w.level ? 'active' : ''))).join('')}</div></div>
 <div class="bench">
 <div class="stack"><div class="frame"><div id="projection">${sceneOf(id, w)}</div><div class="caption"><strong id="reading" aria-live="polite">${list ? w.v.length + ' of ' + list.length + ' pieces' : esc(res.summary)}</strong>${id === 'space' && !matchMedia('(prefers-reduced-motion: reduce)').matches ? btn(stepping ? 'Play' : 'Pause', 'pause', 'chip') : btn('Reset', 'clearWork', 'chip')}</div></div>
 ${m.model ? `<div class="techmeta">${m.model}${courseLink(id)}</div>` : ''}
 ${m.model && !list ? `<details class="panel"><summary>Show the calculations</summary><div id="mathDetail" tabindex="0">${technicalSteps(id, w)}</div></details>` : ''}
 <details class="panel"><summary>How it works</summary><p>${m.hint}</p>${btn('Open lesson notes', 'peek:' + id + ':' + m.skill, 'link')}</details></div>
 <div class="panel stack"><span class="eyebrow">Challenge ${w.level + 1} of 3</span><h3>${m.tasks[w.level]}</h3>
 ${
   success
     ? `<div class="good">All requirements met in ${w.tries} ${w.tries === 1 ? 'attempt' : 'attempts'}.</div><label>What made it work?<textarea maxlength="600" id="workNote" placeholder="Add a short explanation to your project.">${esc(w.note)}</textarea></label>${primary('Save to portfolio', 'archive')}${btn('Try a different setup', 'revise', 'link')}`
     : `${controls}${id === 'ml' ? `<div class="actions">${btn('Back one step', 'stepModel:back', 'chip', w.v[1] ? '' : 'disabled')}${btn('Train one step', 'stepModel:forward', 'chip', w.v[1] < 40 ? '' : 'disabled')}</div>` : ''}<div id="verdict"  role="status">${w.checked ? '<div class="bad">' + res.advice + '</div>' : ''}</div>
 <div class="actions">${primary('Check my work', 'assess')}${btn('Hint', 'clue', 'secondary')}${id === 'space' ? btn('Reset', 'clearWork', 'link') : ''}</div>${w.hint ? '<div class="info">' + m.hint + '</div>' : ''}`
 }
 </div></div></section>`;
}
function projectAction(action, id) {
  if (action === 'project') {
    startProject(id);
    return true;
  }
  if (action === 'reopen') {
    const z = db.gallery[Number(id)];
    projectId = z.id;
    if (
      db.experiments?.[z.id]?.tries &&
      !confirm('Open this saved version in the lab? It replaces the current setup.')
    )
      return true;
    db.experiments ??= {};
    db.experiments[z.id] = { ...z, v: [...z.v], checked: true };
    save();
    show('Workshop');
    return true;
  }
  if (action === 'discard') {
    if (confirm('Remove the saved project from this portfolio?')) {
      db.gallery.splice(+id, 1);
      save();
      show('Portfolio');
    }
    return true;
  }
  if (page !== 'Workshop') return false;
  const w = activeWork(),
    m = missions[projectId];
  switch (action) {
    case 'level':
      if (
        w.level !== +id &&
        ((!w.tries && JSON.stringify(w.v) === JSON.stringify(startValues(projectId))) ||
          confirm('Switch challenge? Your saved portfolio stays. This replaces the current setup.'))
      )
        startProject(projectId, +id);
      return true;
    case 'stepModel': {
      if (projectId !== 'ml') return false;
      const slider = $('[data-meter="1"]');
      slider.value = Number(slider.value) + (id === 'back' ? -1 : 1);
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    }
    case 'pause':
      stepping = !stepping;
      break;
    case 'clue':
      w.hint = true;
      break;
    case 'clearWork':
      w.v = startValues(projectId);
      w.checked = false;
      break;
    case 'push':
      if (!w.v.includes(+id)) w.v.push(+id);
      w.checked = false;
      break;
    case 'pop':
      w.v.splice(+id, 1);
      w.checked = false;
      break;
    case 'revise':
      w.checked = false;
      break;
    case 'assess':
      w.tries++;
      w.checked = true;
      break;
    case 'archive': {
      if (!w.checked || !measure(projectId, w.level, w.v).ok) return true;
      db.gallery = (db.gallery || []).filter((z) => z.id !== projectId || z.level !== w.level);
      db.gallery.unshift({ ...w, id: projectId, time: Date.now(), v: [...w.v] });
      const next = [0, 1, 2].find((l) => !db.gallery.some((z) => z.id === projectId && z.level === l));
      if (next !== undefined)
        db.experiments[projectId] = {
          level: next,
          v: startValues(projectId),
          hint: false,
          checked: false,
          tries: 0,
          note: '',
        };
      save();
      show('Portfolio');
      toast('Project saved');
      return true;
    }
    default:
      return false;
  }
  save();
  show('Workshop', false);
  return true;
}
document.addEventListener('input', (e) => {
  if (page !== 'Workshop') return;
  const w = activeWork(),
    index = e.target.dataset.meter;
  if (e.target.id === 'workNote') {
    w.note = e.target.value;
    save();
    return;
  }
  if (index === undefined) return;
  w.v[+index] = +e.target.value;
  w.checked = false;
  $('#meter' + index).textContent = meterValue(projectId, +index, w.v[+index]);
  $('#projection').innerHTML = sceneOf(projectId, w);
  $('#reading').textContent = measure(projectId, w.level, w.v).summary;
  if ($('#mathDetail')) $('#mathDetail').innerHTML = technicalSteps(projectId, w);
  if (projectId === 'ml') {
    $('[data-do="stepModel:back"]').disabled = !w.v[1];
    $('[data-do="stepModel:forward"]').disabled = w.v[1] === 40;
  }
  $('#verdict').textContent = '';
  animateMoon();
  save();
});
function shelf() {
  if (!db.gallery?.length)
    return `<div class="row info">Create a project you can show. ${btn('Open labs', 'Labs', 'secondary')}</div>`;
  return `<h2>Project collection</h2><div class="collection">${db.gallery
    .map((w, i) => {
      const m = missions[w.id];
      return `<article class="artifact"><div class="snapshot">${m.words ? cover(w.id) : sceneOf(w.id, w)}</div><div class="pad stack"><small>${date(w.time)} · ${w.hint ? 'With a hint' : 'No hint requested'}</small><h3>${m.name} / ${pad(w.level + 1)}</h3><p>${m.tasks[w.level]}</p><strong>${esc(measure(w.id, w.level, w.v).summary)}</strong>${w.note ? '<div class="info">' + esc(w.note) + '</div>' : ''}<div class="actions">${btn('Replay', 'reopen:' + i)}${btn('Remove', 'discard:' + i, 'link')}</div></div></article>`;
    })
    .join('')}</div><div>${primary('Continue in labs', 'Labs')}</div>`;
}
