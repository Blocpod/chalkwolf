function planner() {
  const reviewCount = (db.decks || []).reduce(
    (n, d) => n + d.cards.filter((c) => c.due <= Date.now()).length,
    0,
  );
  const plan = makePlan(db, packs),
    activity = Object.values(db.paths)
      .flatMap((r) => r.history)
      .concat(db.gallery || [], db.notes);
  const count = Object.values(db.paths).reduce((n, r) => n + r.done.length, 0);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i - 6);
    return {
      date: d,
      amount: activity.filter((a) => new Date(a.time).toDateString() === d.toDateString()).length,
    };
  });
  const recent = Object.entries(db.paths)
    .flatMap(([id, r]) => {
      const seen = new Set();
      return r.history
        .filter((a) => {
          if (seen.has(a.id)) return false;
          seen.add(a.id);
          return !a.ok;
        })
        .map((a) => ({ id, a }));
    })
    .sort((x, y) => y.a.time - x.a.time)
    .slice(0, 3);
  const suggested =
    db.mode === 'child'
      ? ['reading', 'numbers', 'color']
      : db.mode === 'professional'
        ? ['ailit', 'webdev', 'spanish']
        : ['color', 'space', 'algebra'];
  return `<section class="stack title">
 <div class="row"><div class="stack"><div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div><h1>${db.name ? esc(db.name) + '’s plan' : 'Your day'}</h1></div><div class="actions" aria-label="Study time">${[5, 10, 20, 30].map((t) => btn(t + ' min', 'minutes:' + t, 'chip ' + ((db.minutes || 10) === t ? 'active' : ''))).join('')}</div></div>
 <div class="split"><div class="stack">${fieldContinue()}${db.mixes?.length ? btn('Open study mixes', 'Mixes', 'secondary') : ''}
 ${reviewCount ? '<div class="row info"><b>' + reviewCount + ' recall cards due</b>' + btn('Study notes', 'Notes', 'secondary') + '</div>' : ''}
 ${
   plan.length
     ? plan
         .map(
           (task, i) =>
             `<article class="todo"><div class="taskswatch">${cover(task.id)}</div><div class="stack"><span class="eyebrow">${i === 0 ? 'Up next' : 'Then'} · ${title(packs[task.id])} · ~${task.time} min</span><h2>${esc(task.title)}</h2><p>${task.reason}</p><div>${primary(task.action.startsWith('review') ? 'Review' : task.action.startsWith('project') ? 'Open lab' : 'Resume', task.action)}</div></div></article>`,
         )
         .join('')
     : `<div class="panel stack"><h2>Choose a starting point</h2><p>Pick a goal below or search all subjects. Your plan adjusts after each check and makes room for reviews.</p>${search()}</div>${cards(suggested)}`
 }
 ${plan.length ? '<p class="meta">Times are estimates. Your plan updates as you learn.</p>' : ''}
 ${db.goals.length ? '<div class="panel stack"><h3>Saved goals</h3>' + db.goals.map((g, i) => btn(esc(g), 'find:' + i, 'link')).join('') + '</div>' : ''}
 </div><div class="stack"><section class="panel stack"><h3>Last seven days</h3>
 <div class="week">${days.map((d) => `<div><div class="activity" style="height:${Math.min(85, 4 + Math.sqrt(d.amount) * 21)}px;background:${d.amount ? '#df572f' : '#dbdbd4'}"></div><small>${d.date.toLocaleDateString(undefined, { weekday: 'narrow' })}</small><b>${d.amount}</b></div>`).join('')}</div><small>Answers, saved projects and reflections</small>
 <div class="row track">Skills completed <b>${count}</b></div><div class="row track">Projects saved <b>${db.gallery?.length || 0}</b></div><div class="row track">Reviews due <b>${due().length}</b></div></section>
 ${recent.length ? `<section class="panel stack"><h3>Worth revisiting</h3>${recent.map(({ id, a }) => btn(esc(packs[id].competencies.find((c) => c.id === a.id).title) + ' ' + icon('open'), 'peek:' + id + ':' + a.id, 'link')).join('')}</section>` : ''}
 <div class="actions">${btn('Missions', 'Missions') + btn('Classifier lab', 'Vision') + btn('My notes', 'Notes') + btn('All paths', 'My path') + btn('New subject', 'Subjects')}</div>
 </div></div></section>`;
}
function cardForLab(id) {
  if (!missions[id]) return '';
  const w = db.experiments?.[id];
  return `<div class="miniCard">${cover(id, true)}<div><small>Hands-on lab</small><h3>${missions[id].name}</h3></div>${btn(w ? 'Resume' : 'Try it', 'project:' + id, 'chip')}</div>`;
}
function launchBar() {
  const next = makePlan(db, packs)[0];
  if (next)
    return `<div class="row planstrip"><div>${icon('spark')}<strong> Today · ${esc(next.title)}</strong><span>${next.reason}</span></div>${btn('My day ' + icon('arrow'), 'Today', 'chip')}</div>`;
  return '';
}
function launchTiles() {
  return `<div class="row topline"><h2>Try a project</h2>${btn('24 labs ' + icon('arrow'), 'Labs', '')}</div>
 <div class="postergrid">${['space', 'color', 'geometry'].map((id, i) => btn(`<div class="posterImage">${sceneOf(id, { level: 0, v: [[108], [223, 102, 65], [7, 5]][i] })}</div><div class="posterCopy"><small>${title(packs[id])}</small><h3>${missions[id].name}</h3><span class="circle">${icon('open')}</span></div>`, 'project:' + id, 'poster')).join('')}</div>`;
}
