let mixIndex = 0;
const activeMix = () => db.mixes?.[mixIndex];
const mixSkill = (t) => built[t.p].competencies.find((c) => c.id === t.c);
const mixCount = (m) => m.list.filter((t) => t.done).length;
function mixPreview() {
  const topics = findMix(built, aliases, searchText);
  if (!topics.length) return '';
  return `<article class="stack panel mixintro"><span class="eyebrow">Study mix · Offline</span><h3>${topics.length} ${topics.length === 1 ? 'lesson' : 'lessons'} for your goal</h3><p>${topics.map((t) => esc(mixSkill(t).title)).join(' · ')}</p><div class="actions">${btn('Create study mix ' + icon('arrow'), 'makeMix', 'primary')}${btn('Saved mixes', 'Mixes', 'link')}</div></article>`;
}
function mixLibrary() {
  return `<section class="slim stack"><h2>Study mixes</h2><p>Enter a topic or combine ideas. Local search ranks the built-in lessons by matching terms, then arranges up to six by difficulty. Use the practice questions to find what needs another look.</p>${search()}<div class="actions">${['Neural networks and gradient descent', 'Power and voltage', 'Robots and feedback', 'Spanish greetings'].map((s, i) => btn(s, 'mixExample:' + i, 'chip')).join('')}</div>
 ${(db.mixes || []).map((m, i) => `<div class="panel stack"><h3>${esc(m.name)}</h3><p>${mixCount(m)} of ${m.list.length} complete</p><div class="actions">${btn('Open', 'openMix:' + i, 'primary')}${btn('Delete', 'removeMix:' + i, 'link')}</div></div>`).join('') || '<p>Choose a topic above to make your first mix.</p>'}</section>`;
}
function studyMix() {
  const m = activeMix(),
    t = m.list[m.at],
    c = mixSkill(t),
    q = c.practice;
  const next = m.list.findIndex((x) => !x.done);
  return `<section class="campus title stack"><div class="row">${btn('← Study mixes', 'Mixes', 'link')}${btn('Print study guide', 'MixPrint', 'secondary')}</div>
 <h2>${esc(m.name)}</h2><div class="fieldSplit"><div class="panel stack"><span class="eyebrow">${title(packs[t.p])} · Practice</span><h3>${esc(c.title)}</h3>${lesson(c)}
 <h3>${esc(q.q)}</h3>
 ${q.choices.map((s, i) => btn(esc(s), 'mixPick:' + i, 'mixChoice ' + (t.pick === i ? (t.done ? 'good' : 'bad') : ''), t.done ? 'disabled' : '')).join('')}
 <div role="status">${t.done ? '<b>Correct.</b> ' + esc(c.key || c.lesson) : t.pick !== -1 ? esc(q.hints[Math.min(t.tries - 1, q.hints.length - 1)]) : ''}</div>
 <div class="actions">${next < 0 ? primary('Review study guide', 'MixPrint') : t.done ? primary('Next lesson', 'mixStep:' + next) : ''}${btn('Open subject', 'pick:' + t.p, 'link')}</div></div>
 <aside class="stack"><h3>${mixCount(m)} / ${m.list.length} lessons practiced</h3>
 ${m.list.map((x, i) => btn(`<span class="ordnum">${x.done ? '✓' : pad(i + 1)}</span><span>${esc(mixSkill(x).title)}</span><small>${i === m.at ? 'Now' : ''}</small>${icon('arrow')}`, 'mixStep:' + i, 'stepRow')).join('')}
 <p>Mixes use practice questions. Formal subject checks stay separate.</p>${btn('Practice again', 'mixReset', 'link')}</aside></div></section>`;
}
function mixSheet() {
  const m = activeMix();
  return `<section class="campus slim stack"><div class="actions">${btn('← Back', 'openMix:' + mixIndex, 'link')}${btn('Print / PDF', 'print', 'primary')}</div><h2>${esc(m.name)}</h2>
 ${m.list
   .map((t, i) => {
     const c = mixSkill(t);
     return `<article class="panel stack"><small>${pad(i + 1)} · ${title(packs[t.p])} · ${t.done ? 'Practiced' : 'To review'}</small><h3>${esc(c.title)}</h3><p>${esc(c.lesson)}</p><b>${esc(c.practice.q)}</b><p>${c.practice.choices.map((s) => esc(s)).join(' / ')}</p></article>`;
   })
   .join('')}<h3>Practice key</h3>${m.list
   .map((t, i) => {
     const c = mixSkill(t);
     return `<p>${pad(i + 1)} · ${esc(c.practice.choices[c.practice.a])} · ${esc(c.key || c.lesson)}</p>`;
   })
   .join('')}</section>`;
}
function mixAction(a, id, button) {
  if (a === 'Mixes') {
    show('Mixes');
    return true;
  }
  if (a === 'mixExample') {
    searchText = button.textContent;
    show('Search');
    return true;
  }
  if (a === 'makeMix') {
    const list = findMix(built, aliases, searchText);
    const all = (db.mixes ??= []);
    if (!list.length) return true;
    mixIndex = all.findIndex((m) => m.name === searchText);
    if (mixIndex < 0) {
      if (all.length >= 20) {
        mixIndex = 0;
        show('Mixes');
        toast('Remove a mix to make space for another.');
        return true;
      }
      all.unshift({ name: searchText, list, at: 0 });
      mixIndex = 0;
      save();
    }
    show('Mix');
    return true;
  }
  if (a === 'openMix') {
    mixIndex = +id;
    show('Mix');
    return true;
  }
  if (a === 'removeMix') {
    if (confirm('Delete this study mix and its practice record?')) {
      db.mixes.splice(+id, 1);
      save();
      show('Mixes');
    }
    return true;
  }
  if (page !== 'Mix') return false;
  const m = activeMix(),
    t = m.list[m.at];
  if (a === 'MixPrint') {
    show('MixPrint');
    return true;
  }
  if (a === 'mixStep') m.at = +id;
  else if (a === 'mixPick' && !t.done) {
    t.pick = +id;
    t.tries++;
    t.done = t.pick === mixSkill(t).practice.a;
  } else if (a === 'mixReset') {
    if (!confirm('Reset only this mix’s practice?')) return true;
    m.at = 0;
    m.list.forEach((x) => Object.assign(x, { pick: -1, tries: 0, done: false }));
  } else return false;
  save();
  show('Mix', a !== 'mixPick');
  return true;
}
