import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { trainLine, technicalIDs } from '../src/technical.mjs';
import { measure, missions } from '../src/projects.mjs';
const out = (id, v, l = 0) => measure(id, l, v).output;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} differs from ${b}`);
test('technical coverage and unique prompts across all subjects', () => {
  const p = JSON.parse(readFileSync(new URL('../src/packs.json', import.meta.url)));
  const qs = Object.values(p).flatMap((x) =>
    x.competencies.flatMap((c) =>
      ['diag', 'practice', 'independent', 'transfer', 'review'].map((k) => c[k].q),
    ),
  );
  assert.equal(new Set(qs).size, 5480);
  assert.equal(technicalIDs.length, 12);
  for (const id of technicalIDs) assert.equal(p[id].competencies.length, 6);
});
test('gradient update, losses, divergence and separate training and validation data', () => {
  const d = trainLine(0, 0.1, 1);
  near(d.weight, 0.8);
  near(d.bias, 0.2);
  near(d.history[0], 9);
  near(d.training, 3.52);
  near(d.validation, 3.88);
  assert.ok(d.train.every((x) => !d.hold.some((h) => h[0] === x[0])));
  assert.ok(trainLine(0, 0.52, 30).training > 9);
  near(trainLine(1, 0.25, 1).weight, -1);
});
test('graph search targets equal actual minima for all four routes', () => {
  for (let i = 0; i < 3; i++) {
    const opts = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ].map((v) => measure('reasoning', i, v));
    const best = Math.min(...opts.map((x) => x.output.cost));
    assert.equal(best, [5, 6, 4][i]);
    for (const x of opts) assert.equal(x.ok, x.output.cost === best);
  }
});
test('inclusive cutoff, false positives and recall', () => {
  assert.deepEqual(out('data', [45]), { tp: 4, fp: 1, fn: 1, precision: 0.8, recall: 0.8 });
  assert.equal(out('data', [95]).tp, 0);
});
test('all softmax weights are positive and normalized', () => {
  for (let a = -3; a <= 3; a++)
    for (let b = -3; b <= 3; b++) {
      const p = out('language', [a, b]);
      near(
        p.reduce((x, y) => x + y),
        1,
      );
      assert.ok(p.every((x) => x > 0));
      near(p[0] / p[1], Math.exp((a - b) / Math.SQRT2));
    }
});
test('XOR from hidden units and a gate agree', () => {
  assert.deepEqual(out('neural', [1, -1, 0]).actual, [0, 1, 1, 0]);
  assert.deepEqual(out('digital', [2, 0]).actual, [0, 1, 1, 0]);
});
test('consistent electrical units and divider ratios', () => {
  assert.deepEqual(out('circuits', [12, 2000]), { current: 6, power: 72 });
  near(out('networks', [9, 3]).voltage, 3);
  near(out('electronics', [20, 4]).at80, 3.1606027941427883);
});
test('a decade above the low-pass knee attenuates more than a decade below', () => {
  const x = out('signals', [10, 100]);
  near(x.fc, 159.15494309189535);
  near(x.lo, 0.8467330159648304);
  near(x.hi, 0.15717672547758985);
});
test('gain of two oscillates and gain of one reaches target', () => {
  assert.deepEqual(out('control', [200]).slice(0, 5), [0, 20, 0, 20, 0]);
  assert.ok(
    out('control', [100])
      .slice(1)
      .every((x) => x === 10),
  );
});
test('exhaustive slider grid uses finite outputs and reachable targets', () => {
  for (const id of technicalIDs) {
    const m = missions[id];
    if (m.words) continue;
    let vectors = [[]];
    for (const [, lo, hi, , step] of m.controls)
      vectors = vectors.flatMap((prefix) =>
        Array.from({ length: (hi - lo) / step + 1 }, (_, i) => [...prefix, lo + i * step]),
      );
    for (let l = 0; l < 3; l++) {
      let wins = 0;
      for (const v of vectors) {
        const trial = measure(id, l, v);
        assert.ok(!/null|NaN|Infinity/.test(JSON.stringify(trial.output)));
        if (trial.ok) wins++;
      }
      assert.ok(wins > 0 && wins < vectors.length);
    }
  }
});
