import test from 'node:test';
import assert from 'node:assert/strict';
import { measure, missions, startValues, makePlan, validWork } from '../src/projects.mjs';
import { readFileSync } from 'node:fs';
import { pathFor, normalizePack } from '../src/core-engine.mjs';
const p = JSON.parse(readFileSync(new URL('../src/packs.json', import.meta.url)));
const solutions = JSON.parse(readFileSync(new URL('solutions.json', import.meta.url)));
for (const id of Object.keys(missions))
  test(id + ' has three reachable projects and actionable feedback', () => {
    const m = missions[id];
    assert.ok(p[id].competencies.some((c) => c.id === m.skill));
    for (let i = 0; i < 3; i++) {
      const trial = measure(id, i, startValues(id));
      assert.equal(trial.ok, false);
      assert.ok(trial.advice.length > 8);
      const ans = solutions[id][i];
      assert.equal(measure(id, i, ans).ok, true);
      const attempt = ans.slice();
      attempt[0] = 10000;
      assert.throws(() => measure(id, i, attempt));
    }
  });
test('projects cannot be imported as successful with invalid evidence', () => {
  const sample = { id: 'geometry', level: 0, v: [6, 4], tries: 2, hint: false, note: '', time: 78 };
  validWork({ gallery: [sample] });
  assert.throws(() => validWork({ gallery: [{ ...sample, v: [3, 8] }] }));
  assert.throws(() => validWork({ experiments: { random: sample } }));
});
test('schedule honors due date, time limit and suspended work', () => {
  const r = pathFor(normalizePack(p.space), 'test');
  const data = { active: 'space', minutes: 5, paths: { space: r } };
  r.reviews.gravity = { due: 100, days: 2 };
  assert.equal(makePlan(data, p, 99)[0].action, 'resume:space');
  const plan = makePlan(data, p, 100);
  assert.equal(plan[0].action, 'review:space:gravity');
  assert.equal(plan.length, 1);
  r.pending = {};
  assert.equal(makePlan(data, p, 101)[0].action, 'resume:space');
  delete r.pending;
  data.minutes = 20;
  assert.ok(makePlan(data, p, 100).some((x) => x.action === 'project:space'));
});
test('no task outside the chosen schedule or a solved lab', () => {
  const data = {
    paths: {},
    experiments: { webdev: { level: 2 } },
    gallery: [{ id: 'webdev', level: 2 }],
  };
  assert.equal(makePlan(data, p).length, 0);
});
