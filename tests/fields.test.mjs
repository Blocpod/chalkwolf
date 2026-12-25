import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  fields,
  itemAt,
  evaluateDesign,
  fieldCheck,
  freshField,
  fieldAdvance,
  fieldCredit,
  fieldItem,
  nextProblem,
  validateFieldwork,
  makeVision,
  datasets,
  predict,
  visionScore,
  editPoint,
} from '../src/fields.mjs';
import { findMix, validateMix } from '../src/mix.mjs';
const packs = JSON.parse(readFileSync(new URL('../src/packs.json', import.meta.url)));
const examples = [
  [3, 10],
  [4, 9],
  [8, 5],
  [4, 10],
  [7, 5],
  [3, 10],
  [4, 10],
  [5, 10],
  [4, 10],
  [5, 10],
  [8, 3],
  [10, 6],
];
test('all 8640 numerical variants have distinct prompts, fully bound inputs and finite answers', () => {
  const seen = new Set();
  for (const [m, f] of fields.entries()) {
    assert.equal(f.steps.length, 6);
    for (const p of f.links.split(' ')) assert.ok(packs[p]);
    for (let i = 0; i < 6; i++)
      for (let n = 0; n < 120; n++) {
        const v = itemAt(m, i, n);
        assert.ok(Number.isFinite(v.answer));
        assert.doesNotMatch(v.prompt + v.formula, /[{}]|NaN/);
        seen.add(v.prompt);
      }
  }
  assert.equal(seen.size, 8640);
});
test('known values for energy, precision, sound travel, sampling noise, feedback, memory, motion and frame budget', () => {
  for (const [m, i, n, v] of [
    [0, 2, 0, 2],
    [1, 2, 0, 85.71],
    [2, 1, 0, 0.4],
    [3, 0, 0, 29],
    [4, 4, 0, 5],
    [5, 4, 0, 7.6],
    [6, 1, 0, 20],
    [7, 3, 0, 50],
    [8, 0, 0, 1.6],
    [9, 4, 0, 0.4],
    [10, 4, 0, 5.56],
    [11, 0, 0, 49],
  ])
    assert.equal(itemAt(m, i, n).answer, v);
});
for (const [m, f] of fields.entries())
  test(f.name + ' complete journey and design grid', () => {
    const s = freshField(),
      backup = { expeditions: { [m]: s } };
    for (let j = 0; j < 12; j++) {
      const i = nextProblem(s),
        t = s.skills[i];
      fieldAdvance(t);
      const v = fieldItem(m, i, t);
      assert.ok(fieldCheck(m, i, t, v.answer));
      assert.equal(fieldCheck(m, i, t, v.answer), false);
      validateFieldwork(backup);
    }
    assert.equal(fieldCredit(s), 12);
    const [u, v] = examples[m];
    assert.ok(evaluateDesign(m, u, v).ok);
    let passes = 0;
    for (let x = 1; x <= 10; x++)
      for (let y = 1; y <= 10; y++) {
        const r = evaluateDesign(m, x, y);
        assert.ok(Number.isFinite(r.result + r.cost));
        if (r.ok) passes++;
      }
    assert.ok(passes >= 1 && passes < 100);
    s.saved = { settings: examples[m], time: 5, memo: 'Test written explanation' };
    validateFieldwork(backup);
    s.saved.settings = [1, 1];
    assert.throws(() => validateFieldwork(backup));
  });
test('missed questions rotate all 120 parameter pairs before repeating', () => {
  const t = freshField().skills[0],
    problems = new Set();
  for (let n = 0; n < 120; n++) {
    problems.add(fieldItem(0, 0, t).prompt);
    fieldCheck(0, 0, t, -5);
    fieldAdvance(t);
  }
  assert.equal(t.wins, 0);
  assert.equal(problems.size, 120);
});
test('nearest neighbors change with feature scaling and use majority vote', () => {
  const v = makeVision();
  v.points = [
    [4, 0, 0],
    [0, 5, 1],
    [0, 4, 1],
  ];
  v.k = 1;
  assert.equal(predict(v, 0, 0).label, 0);
  v.scale = 2;
  assert.equal(predict(v, 0, 0).label, 1);
  v.scale = 1;
  v.k = 3;
  assert.equal(predict(v, 0, 0).votes, 2);
});
test('training and validation are disjoint on all sets and cannot overlap through editing or import', () => {
  for (let i = 0; i < datasets.length; i++) {
    const v = makeVision(i);
    validateFieldwork({ vision: v });
    v.tool = '1';
    const [x, y] = datasets[i].test[0];
    assert.match(editPoint(v, x, y), /reserved/);
    v.points.push([x, y, 0]);
    assert.throws(() => validateFieldwork({ visionBest: v }));
  }
});
test('XOR benchmark distinguishes local and overly broad neighborhoods', () => {
  const v = makeVision(1);
  assert.equal(visionScore(v), 8);
  v.k = 9;
  assert.equal(visionScore(v), 0);
});
test('study mixes match query terms, avoid irrelevant prompts and reject forged completion', () => {
  const list = findMix(packs, {}, 'Neural networks and gradient descent');
  assert.ok(list.some((x) => x.p === 'ml' && x.c === 'descent'));
  assert.ok(list.some((x) => x.p === 'neural'));
  assert.deepEqual(findMix(packs, {}, 'unmatchedxyz'), []);
  const d = { mixes: [{ name: 'TEST', list, at: 0 }] };
  validateMix(d, packs);
  list[0].done = true;
  assert.throws(() => validateMix(d, packs));
});

import { trainNet, checkNet, initialNet } from '../src/net.mjs';
test('linear separation fails for XOR while a hidden layer fits all four corners', () => {
  const cfg = { ...initialNet(), epochs: 500 };
  const linear = trainNet({ ...cfg, width: 0 });
  assert.ok(linear.correct < 4);
  assert.ok(linear.history.at(-1) > 0.69);
  const nn = trainNet(cfg);
  assert.equal(nn.correct, 4);
  assert.ok(nn.history.at(-1) < 0.03);
  assert.equal(trainNet({ ...cfg, width: 0, gate: 1 }).correct, 4);
  assert.equal(trainNet({ ...cfg, width: 0, gate: 2 }).correct, 4);
});
test('one update of the logistic model follows the analytical derivative', () => {
  const c = { ...initialNet(), width: 0, rate: 0.03 },
    first = trainNet(c),
    second = trainNet({ ...c, epochs: 1 });
  for (let j = 0; j < 2; j++) {
    const grad = first.results.reduce((acc, r) => acc + (r.prob - r.target) * (j ? r.y : r.x), 0) / 4;
    assert.ok(Math.abs(first.weights[j] - grad * 0.03 - second.weights[j]) < 1e-11);
  }
  assert.throws(() => checkNet({ ...c, epochs: 1e9 }));
  assert.throws(() => checkNet({ ...c, width: 2000 }));
});
test('training stays finite at each upper bound', () => {
  for (let gate = 0; gate <= 2; gate++)
    for (const width of [0, 2, 4, 6]) {
      const run = trainNet({ gate, width, epochs: 3000, rate: 3 });
      assert.ok(run.history.every(Number.isFinite));
    }
});
test('neural networks does not match passive electrical networks', () => {
  const list = findMix(packs, {}, 'Neural networks and gradient descent');
  assert.ok(list.every((t) => t.p !== 'networks' && t.p !== 'electronics'));
});
