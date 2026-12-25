export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const masteryKey = (packId, compId) => `${packId}:${compId}`;

export function normalizePack(pack) {
  const p = structuredClone(pack);
  p.competencies.forEach((c, i) => {
    if (c.prerequisites === undefined) c.prerequisites = i ? [p.competencies[i - 1].id] : [];
  });
  return p;
}

export function validatePack(pack) {
  if (!pack || typeof pack !== 'object') throw new Error('invalid pack object');
  checkFields(pack);
  if (!pack.id || !pack.title || !Array.isArray(pack.competencies) || pack.competencies.length < 1) {
    throw new Error('id, title, and competencies are required');
  }
  if (pack.competencies.length > 80) throw Error('Too many skills');
  const ids = new Set(pack.competencies.map((c) => c.id));
  if (ids.size !== pack.competencies.length) throw new Error('competency ids must be unique');
  for (const c of pack.competencies) {
    if (!c.id || !c.title || !c.lesson || !c.diag || !c.practice || !c.transfer) {
      throw new Error(`competency ${c.id || '?'} is missing required fields`);
    }
    if (typeof c.difficulty !== 'number' || c.difficulty < 0 || c.difficulty > 1) {
      throw new Error(`${c.id}.difficulty must be between 0 and 1`);
    }
    for (const kind of ['diag', 'practice', 'transfer']) {
      const item = c[kind];
      if (
        !Array.isArray(item.choices) ||
        item.choices.length < 2 ||
        !Number.isInteger(item.a) ||
        item.a < 0 ||
        item.a >= item.choices.length
      ) {
        throw new Error(`${c.id}.${kind} requires valid choices and answer index`);
      }
    }
    for (const req of c.prerequisites || []) {
      if (!ids.has(req) || req === c.id) throw new Error(`${c.id} has an invalid prerequisite: ${req}`);
    }
  }
  const byId = Object.fromEntries(pack.competencies.map((c) => [c.id, c]));
  const visiting = new Set();
  const done = new Set();
  const walk = (id) => {
    if (done.has(id)) return;
    if (visiting.has(id)) throw new Error('competency prerequisites contain a cycle');
    visiting.add(id);
    for (const req of byId[id].prerequisites || []) walk(req);
    visiting.delete(id);
    done.add(id);
  };
  for (const id of ids) walk(id);
  return true;
}

export function updateAbility(ability, difficulty, correct, learningRate = 0.18) {
  return clamp(
    ability + learningRate * ((correct ? 1 : 0) - clamp(0.5 + ability - difficulty, 0.1, 0.9)),
    0.04,
    0.96,
  );
}

export function chooseDiagnosticCompetency(pack, ability, asked = []) {
  const seen = new Set(asked);
  return (
    pack.competencies
      .filter((c) => !seen.has(c.id))
      .map((c) => ({ c, distance: Math.abs(c.difficulty - ability) }))
      .sort((a, b) => a.distance - b.distance)[0]?.c || null
  );
}

export function prereqsMet(comp, masteryById, threshold = 70) {
  return (comp.prerequisites || []).every((id) => (masteryById[id] || 0) >= threshold);
}

export function nextEligibleCompetency(
  pack,
  masteryById,
  masteryThreshold = 70,
  prerequisiteThreshold = 70,
) {
  const eligible = pack.competencies
    .filter(
      (c) =>
        (masteryById[c.id] || 0) < masteryThreshold && prereqsMet(c, masteryById, prerequisiteThreshold),
    )
    .sort((a, b) => a.difficulty - b.difficulty);
  if (eligible.length) return eligible[0];

  const blocked = pack.competencies.filter((c) => (masteryById[c.id] || 0) < masteryThreshold);
  for (const c of blocked) {
    const missing = (c.prerequisites || []).find((id) => (masteryById[id] || 0) < masteryThreshold);
    if (missing) return pack.competencies.find((x) => x.id === missing) || c;
  }
  return blocked[0] || null;
}

export function masteryDelta({
  correct,
  independent = false,
  transfer = false,
  hints = 0,
  review = false,
}) {
  if (!correct) return independent ? -8 : -3;
  if (review) return 8;
  if (transfer) return 18;
  if (independent) return 20;
  return Math.max(6, 12 - hints * 3);
}

export function nextReviewInterval(currentDays = 2, success = true) {
  if (!success) return 1;
  return Math.min(Math.max(2, currentDays) * 2, 60);
}

export const exams = ['diag', 'practice', 'independent', 'transfer', 'review'];
export const validId = (x) =>
  typeof x === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(x) && !(x in Object.prototype);
function checkFields(p) {
  const str = (s, n = 4000) => typeof s === 'string' && s.trim() && s.length <= n;
  if (!validId(p.id) || !str(p.title, 150) || !Array.isArray(p.competencies))
    throw Error('Invalid subject name or ID');
  for (const c of p.competencies) {
    if (
      !validId(c?.id) ||
      !str(c.title, 150) ||
      !str(c.lesson) ||
      !Number.isFinite(c.difficulty) ||
      (c.prerequisites !== undefined &&
        (!Array.isArray(c.prerequisites) || !c.prerequisites.every(validId)))
    )
      throw Error('Invalid skill');
    for (const k of ['desc', 'key', 'example'])
      if (c[k] != null && !str(c[k])) throw Error('Invalid lesson field');
    for (const k of exams) {
      const x = c[k];
      if (x === undefined && ['independent', 'review'].includes(k)) continue;
      if (
        !str(x?.q) ||
        !Array.isArray(x.choices) ||
        x.choices.length < 2 ||
        x.choices.length > 8 ||
        !x.choices.every((y) => str(y, 700)) ||
        new Set(x.choices.map((y) => y.trim())).size !== x.choices.length ||
        !Number.isInteger(x.a) ||
        x.a < 0 ||
        x.a >= x.choices.length ||
        (x.hints !== undefined && (!Array.isArray(x.hints) || !x.hints.every((y) => str(y))))
      )
        throw Error('Invalid ' + k + ' question');
    }
  }
}
export const day = 86400000;
export const fullSet = (c) =>
  exams.every((k) => c[k]) && new Set(exams.map((k) => c[k].q.trim().toLowerCase())).size === 5;
export function route(p, r) {
  return p.competencies.find(
    (c) => !r.done.includes(c.id) && c.prerequisites.every((id) => r.done.includes(id)),
  );
}
export function pathFor(p, goal, level = 'start', focus = null) {
  const r = {
    goal,
    seed: Math.floor(Math.random() * 4294967296),
    done: [],
    probes: [],
    history: [],
    reviews: {},
    hints: 0,
    ability: level === 'advanced' ? 0.78 : 0.45,
    step: 'lesson',
  };
  r.skill = focus || route(p, r).id;
  if (level !== 'start') {
    r.step = 'diag';
    r.skill = chooseDiagnosticCompetency(p, r.ability).id;
  }
  return r;
}
export function advance(p, r) {
  const c = route(p, r);
  r.step = !c
    ? 'complete'
    : r.probes.some((a) => a.id === c.id && a.ok) &&
        !r.history.some((a) => a.id === c.id && a.step === 'independent')
      ? 'independent'
      : 'lesson';
  if (c) r.skill = c.id;
  r.hints = 0;
}
export function itemFor(p, r) {
  const c = p.competencies.find((x) => x.id === r.skill);
  return c[r.step] || (r.step === 'independent' ? c.diag : null);
}
export function submit(p, r, index, now = Date.now()) {
  if (r.pending || !exams.includes(r.step)) return false;
  const x = itemFor(p, r),
    c = p.competencies.find((v) => v.id === r.skill);
  if (!Number.isInteger(index) || index < -1 || index >= x.choices.length) return false;
  const ok = index === x.a,
    step = r.step,
    id = r.skill;
  const record = { id, step, ok, index, time: now, hints: r.hints };
  r.history.unshift(record);
  r.history.length = Math.min(1000, r.history.length);
  if (step === 'diag') {
    r.probes.push(record);
    r.ability = updateAbility(r.ability, c.difficulty, ok);
    const next = chooseDiagnosticCompetency(
      p,
      r.ability,
      r.probes.map((v) => v.id),
    );
    if (next && r.probes.length < 4) r.skill = next.id;
    else advance(p, r);
    return true;
  }
  let next = ok
    ? { practice: 'independent', independent: 'transfer', transfer: 'result' }[step]
    : 'lesson';
  if (step === 'transfer' && ok && !r.done.includes(id)) {
    r.done.push(id);
    if (fullSet(c)) r.reviews[id] = { days: 2, due: now + 2 * day };
  }
  if (step === 'review') {
    const days = nextReviewInterval(r.reviews[id].days, ok);
    r.reviews[id] = { days, due: now + days * day, ok };
    next = 'restore';
  }
  r.pending = { ok, index, next };
  return true;
}
export function proceed(r) {
  if (!r.pending) return;
  const next = r.pending.next;
  delete r.pending;
  r.hints = 0;
  if (next === 'restore') {
    Object.assign(r, r.paused);
    delete r.paused;
  } else r.step = next;
}
export function startReview(r, id, now = Date.now()) {
  if (!r.reviews[id] || r.reviews[id].due > now || r.pending || r.paused || r.step === 'diag')
    return false;
  r.paused = { skill: r.skill, step: r.step, hints: r.hints };
  r.skill = id;
  r.step = 'review';
  r.hints = 0;
  return true;
}

// Exact, bounded integer-coefficient equations. Only the supported grammar is accepted.
export function workEquation(goal) {
  const match = goal
    .toLowerCase()
    .replace(/−/g, '-')
    .trim()
    .replace(/^solve\s+/, '')
    .replace(/\s+/g, '')
    .match(/^([+-]?\d{0,5})x([+-]\d{1,5})?=([+-]?\d{1,5})[?]?$/);
  if (!match) return null;
  const a = Number(['', '+', '-'].includes(match[1]) ? match[1] + '1' : match[1]),
    b = Number(match[2] || 0),
    c = Number(match[3]);
  if (a === 0) return null;
  const value =
    (c - b) % a === 0 ? String((c - b) / a) : String((c - b) * Math.sign(a)) + '/' + Math.abs(a);
  return {
    a,
    b,
    c,
    value,
    steps: [
      ...(b
        ? [
            (b > 0 ? 'Subtract ' : 'Add ') +
              Math.abs(b) +
              (b > 0 ? ' from' : ' to') +
              ' both sides. That leaves ' +
              a +
              'x = ' +
              (c - b) +
              '.',
          ]
        : []),
      (a !== 1 ? 'Divide both sides by ' + a + '. ' : '') + 'The solution is x = ' + value + '.',
      'Check by substitution. ' +
        a +
        ' × (' +
        value +
        ') ' +
        (b < 0 ? '−' : '+') +
        ' ' +
        Math.abs(b) +
        ' = ' +
        c +
        '.',
    ],
  };
}
