import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  normalizePack,
  validatePack,
  fullSet,
  pathFor,
  advance,
  itemFor,
  submit,
  proceed,
  startReview,
  day,
  route,
} from '../src/core-engine.mjs';
const packs = JSON.parse(readFileSync(new URL('../src/packs.json', import.meta.url)));
const p = normalizePack(packs.algebra);
const correct = (r, sub = p, t = 0) => submit(sub, r, itemFor(sub, r).a, t);
test('all 264 subjects have separate guided, independent, transfer and review prompts', () => {
  let count = 0;
  for (const [id, raw] of Object.entries(packs)) {
    const pack = normalizePack(raw);
    assert.equal(id, pack.id);
    assert.ok(validatePack(pack));
    for (const c of pack.competencies) {
      assert.ok(fullSet(c));
      assert.ok(c.practice.hints.length >= 2);
      count++;
    }
  }
  assert.equal(count, 1096);
});
for (const raw of Object.values(packs))
  test(raw.id + ' entire learning path, replay guard and review', () => {
    const sub = normalizePack(raw),
      r = pathFor(sub, sub.title);
    for (const c of sub.competencies) {
      assert.equal(r.skill, c.id);
      assert.equal(r.step, 'lesson');
      r.step = 'practice';
      for (const step of ['practice', 'independent', 'transfer']) {
        assert.equal(r.step, step);
        assert.ok(correct(r, sub));
        assert.equal(correct(r, sub), false);
        proceed(r);
      }
      assert.equal(r.step, 'result');
      assert.equal(startReview(r, c.id, day), false);
      assert.equal(startReview(r, c.id, 2 * day), true);
      assert.ok(correct(r, sub, 2 * day));
      proceed(r);
      assert.equal(r.reviews[c.id].due, 6 * day);
      assert.equal(r.step, 'result');
      advance(sub, r);
    }
    assert.equal(r.step, 'complete');
    assert.equal(r.history.length, r.done.length * 4);
  });
test('placement cannot credit unseen skills or skip required transfer', () => {
  const r = pathFor(p, 'Math', 'some');
  while (r.step === 'diag') correct(r);
  assert.equal(r.probes.length, 4);
  assert.deepEqual(r.done, []);
  assert.equal(r.skill, 'num');
  assert.equal(r.step, r.probes.some((e) => e.id === 'num') ? 'independent' : 'lesson');
});
test('missed independent check resets support without credit', () => {
  const r = pathFor(p, 'Math');
  r.step = 'practice';
  r.hints = 2;
  correct(r);
  proceed(r);
  assert.equal(r.hints, 0);
  submit(p, r, -1);
  proceed(r);
  assert.equal(r.step, 'lesson');
  assert.deepEqual(r.done, []);
});
test('failed review reschedules at one day and restores prior session', () => {
  const r = pathFor(p, 'Math');
  r.step = 'practice';
  for (let i = 0; i < 3; i++) {
    correct(r);
    proceed(r);
  }
  advance(p, r);
  assert.equal(r.skill, 'ops');
  startReview(r, 'num', 2 * day);
  submit(p, r, -1, 2 * day);
  proceed(r);
  assert.equal(r.skill, 'ops');
  assert.equal(r.reviews.num.due, 3 * day);
});
test('branch merge waits for both parent skills', () => {
  const q = structuredClone(p);
  q.competencies[2].prerequisites = [];
  q.competencies[3].prerequisites = ['ops', 'frac'];
  assert.equal(route(q, { done: ['num', 'ops'] }).id, 'frac');
});
test('invalid imports, missing prompts, reserved keys and duplicate choices rejected', () => {
  for (const mutate of [
    (p) => (p.id = 'constructor'),
    (p) => (p.competencies[0].id = 'bad:id'),
    (p) => (p.competencies[0].review.a = 15),
    (p) => (p.competencies[0].diag.q = ''),
    (p) => (p.competencies[0].practice.choices = ['a', 'a']),
  ]) {
    const x = structuredClone(p);
    mutate(x);
    assert.throws(() => validatePack(x));
  }
});
import { workEquation } from '../src/core-engine.mjs';
test('equation workshop handles signs, fractions and unsupported input', () => {
  assert.equal(workEquation('Solve 2x + 3 = 15').value, '6');
  assert.equal(workEquation('−x − 3 = 15').value, '-18');
  assert.equal(workEquation('3x = 1').value, '1/3');
  for (const s of ['x + y = 20', 'x(4) = 15', '0x = 5', 'x = 4.1', 'x² = 16'])
    assert.equal(workEquation(s), null);
});
