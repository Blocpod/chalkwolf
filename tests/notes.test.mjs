import test from 'node:test';
import assert from 'node:assert/strict';
import { makeCards, gradeCard, checkDecks } from '../src/recall.mjs';
test('typed pairs support accents, exact matches and delayed recall', () => {
  const [card] = makeCards('Name the capital :: Bogotá');
  assert.equal(gradeCard(card, 'bogota', 100), false);
  assert.equal(card.due, 600100);
  assert.equal(gradeCard(card, 'Bogotá', 101), null);
  assert.equal(gradeCard(card, '  BOGOTÁ. ', 600100), true);
  assert.equal(card.days, 1);
  assert.equal(gradeCard(card, 'Bogotá', card.due), true);
  assert.equal(card.days, 2);
});
test('plain sentences produce editable cloze cards with source answers', () => {
  const deck = makeCards('Water freezes in cold conditions. Birds build nests.');
  assert.equal(deck.length, 2);
  assert.ok(deck[0].q.includes('____'));
  assert.equal(deck[0].a, 'conditions');
  assert.equal(makeCards('A :: B\nA :: B').length, 1);
});
test('malformed backups are not accepted as note decks', () => {
  assert.throws(() => checkDecks({ decks: [{ name: 'test', cards: [{ a: 1 }] }] }));
  assert.equal(makeCards(' ').length, 0);
});
