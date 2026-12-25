import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {artworkCSS} from '../artwork.mjs';

const packs = JSON.parse(readFileSync('src/packs.json'));
test('240 course covers use distinct cells on complete, correctly sized WebP sheets', () => {
  const used = new Set();
  const css = artworkCSS(packs, file => {
    const bytes = readFileSync('src/' + file);
    assert.equal(bytes.toString('ascii', 8, 16), 'WEBPVP8 ');
    assert.equal(bytes.readUInt16LE(26) & 16383, 1536);
    assert.equal(bytes.readUInt16LE(28) & 16383, 1024);
    assert(!used.has(file));
    used.add(file);
    return file;
  });
  assert.equal(used.size, 20);
  assert.equal(css.match(/background-position:/g).length, 240);
  assert.equal(new Set(css.match(/background-position:[^}]+/g)).size, 12);
});
test('curriculum renaming cannot silently mislabel a cover', () => {
  const id = 'school-ai-01';
  assert.throws(() => artworkCSS({...packs, [id]: {...packs[id], title:'New topic'}}, f => f), /Check artwork/);
});
