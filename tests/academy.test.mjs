import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { worked, tiers, colleges } from '../src/syllabus.mjs';
const read = (name) =>
  JSON.parse(readFileSync(new URL('../src/' + name + '.json', import.meta.url), 'utf8'));
const packs = read('packs'),
  core = read('core-packs'),
  all = Object.values(packs),
  extra = all.filter((p) => p.school);
test('original packs remain intact, new subjects have distinct titles, assignments and teaching notes', () => {
  assert.equal(Object.keys(core).length, 24);
  for (const [k, v] of Object.entries(core)) assert.deepEqual(packs[k], v);
  assert.equal(new Set(all.map((p) => p.title.toLowerCase().trim())).size, 264);
  for (const field of ['project', 'insight'])
    assert.equal(new Set(extra.map((p) => p[field])).size, 240);
  assert.equal(all.flatMap((p) => p.competencies).length, 1096);
});
for (const key of Object.keys(colleges))
  test(key + ' spans six ordered levels with solved cases, precise answers and varied drills', () => {
    const stream = extra.filter((p) => p.school === key);
    assert.equal(stream.length, 48);
    for (const level of tiers) assert.equal(stream.filter((p) => p.level === level).length, 8);
    stream.forEach((p, n) => {
      assert.equal(p.rank, n);
      assert.equal(p.level, tiers[Math.floor(n / 8)]);
      assert.equal(p.competencies.length, 4);
      const c = p.competencies[3];
      for (const [i, k] of ['diag', 'practice', 'independent', 'transfer', 'review'].entries()) {
        const item = c[k];
        assert.ok(item.explanation);
        if (n >= 40 && k === 'transfer') {
          assert.ok(item.explanation.length > 55, item.q);
          assert.ok(c.key.length > 90);
          continue;
        }
        assert.equal(Number(item.choices[item.a]), worked(p.calc, i + 1).y);
      }
      const prompts = new Set();
      for (let j = 6; j <= 12; j++) {
        const v = worked(p.calc, j);
        assert.ok(Number.isFinite(v.y));
        assert.equal(v.choices.length, 3);
        assert.ok(!/[@#]/.test(v.show));
        assert.ok(!v.show.includes('NaN'));
        prompts.add(v.show);
      }
      assert.equal(prompts.size, 7, p.title);
    });
  });
test('quantitative examples match independent reference calculations', () => {
  for (const [op, result] of Object.entries({
    gamma: 0.71,
    par: 1.71,
    conv: 11,
    dense: 26,
    hyp: 12.17,
    td: 13,
    tri: 15,
    boost: 12.2,
    mse: 74,
    pct: 16.67,
    mod: 1,
    tau: 166.67,
    span: 4,
  }))
    assert.equal(worked(op + ' @ #', 0).y, result, op);
  const selected = {
    'ai-41': 'B with regret 3',
    'ml-43': '3.7',
    'ee-43': '−0.05 ns',
    'robot-41': '(2, 4)',
    'code-48': '14',
  };
  for (const [id, y] of Object.entries(selected)) {
    const q = packs['school-' + id].competencies[3].transfer;
    assert.equal(q.choices[q.a], y);
  }
});
