import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizePack,
  validatePack,
  updateAbility,
  chooseDiagnosticCompetency,
  nextEligibleCompetency,
  masteryDelta,
  nextReviewInterval,
  masteryKey,
} from '../src/core-engine.mjs';

const raw = {
  id: 'test',
  title: 'Test',
  version: '1',
  competencies: [
    {
      id: 'a',
      title: 'A',
      difficulty: 0.2,
      lesson: 'A lesson',
      diag: { q: '?', choices: ['x', 'y'], a: 0 },
      practice: { q: '?', choices: ['x', 'y'], a: 0, hints: ['h'] },
      transfer: { q: '?', choices: ['x', 'y'], a: 0 },
    },
    {
      id: 'b',
      title: 'B',
      difficulty: 0.5,
      lesson: 'B lesson',
      diag: { q: '?', choices: ['x', 'y'], a: 0 },
      practice: { q: '?', choices: ['x', 'y'], a: 0, hints: ['h'] },
      transfer: { q: '?', choices: ['x', 'y'], a: 0 },
    },
    {
      id: 'c',
      title: 'C',
      difficulty: 0.8,
      lesson: 'C lesson',
      diag: { q: '?', choices: ['x', 'y'], a: 0 },
      practice: { q: '?', choices: ['x', 'y'], a: 0, hints: ['h'] },
      transfer: { q: '?', choices: ['x', 'y'], a: 0 },
    },
  ],
};

test('normalization converts ordered competencies into a valid prerequisite DAG', () => {
  const p = normalizePack(raw);
  assert.deepEqual(p.competencies[0].prerequisites, []);
  assert.deepEqual(p.competencies[1].prerequisites, ['a']);
  assert.deepEqual(p.competencies[2].prerequisites, ['b']);
  assert.equal(validatePack(p), true);
});

test('cycle validation rejects impossible competency graphs', () => {
  const p = normalizePack(raw);
  p.competencies[0].prerequisites = ['c'];
  assert.throws(() => validatePack(p), /cycle/);
});

test('adaptive diagnostic moves estimate up after correct and down after incorrect evidence', () => {
  assert.ok(updateAbility(0.5, 0.5, true) > 0.5);
  assert.ok(updateAbility(0.5, 0.5, false) < 0.5);
  const p = normalizePack(raw);
  assert.equal(chooseDiagnosticCompetency(p, 0.52, []).id, 'b');
});

test('graph selects only competencies whose prerequisites are mastered', () => {
  const p = normalizePack(raw);
  assert.equal(nextEligibleCompetency(p, {}).id, 'a');
  assert.equal(nextEligibleCompetency(p, { a: 74 }).id, 'b');
  assert.equal(nextEligibleCompetency(p, { a: 90, b: 74 }).id, 'c');
  assert.equal(nextEligibleCompetency(p, { a: 90, b: 90, c: 90 }), null);
});

test('mastery evidence rewards independence more than assisted practice', () => {
  assert.ok(
    masteryDelta({ correct: true, independent: true }) > masteryDelta({ correct: true, hints: 1 }),
  );
  assert.equal(masteryDelta({ correct: false, independent: true }), -8);
  assert.equal(masteryDelta({ correct: true, review: true }), 8);
});

test('spaced review expands after success and contracts after a miss', () => {
  assert.equal(nextReviewInterval(2, true), 4);
  assert.equal(nextReviewInterval(32, true), 60);
  assert.equal(nextReviewInterval(14, false), 1);
});

test('mastery ids are namespaced per Subject Pack', () => {
  assert.equal(masteryKey('algebra', 'state'), 'algebra:state');
  assert.notEqual(masteryKey('algebra', 'state'), masteryKey('webdev', 'state'));
});
