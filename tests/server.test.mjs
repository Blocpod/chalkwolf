import test from 'node:test';
import assert from 'node:assert/strict';
import { createSchool } from '../server.mjs';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
async function fixture(t, options = {}) {
  const calls = [];
  const server = createSchool({
    token: 'fixture',
    model: 'fixture',
    provider: async (u, o) => {
      calls.push(JSON.parse(o.body));
      return Response.json({ output_text: 'Test explanation' });
    },
    ...options,
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const post = (body = {}, route = '/api/tutor', origin = base) =>
    fetch(base + route, {
      method: 'POST',
      headers: { origin, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        state: 'lesson',
        ageMode: 'adult',
        question: 'Why?',
        competency: { title: 'Topic', lesson: 'A lesson', choices: ['private fixture'] },
        ...body,
      }),
    });
  return { post, base, calls };
}
test('no provider access without configuration and no exposure of private files', async (t) => {
  const { post, base } = await fixture(t, { token: '' });
  assert.equal((await post()).status, 503);
  assert.equal((await fetch(base + '/.env')).status, 404);
  assert.equal((await fetch(base + '/src/app.js')).status, 404);
  const res = await fetch(base);
  assert.equal(res.status, 200);
  assert.ok(res.headers.get('content-security-policy').includes("frame-ancestors 'none'"));
});
test('origin, mode, body limits and independent stage checked before provider call', async (t) => {
  const { post, calls } = await fixture(t);
  assert.equal((await post({}, '/api/tutor', 'https://example.org')).status, 403);
  for (const ageMode of ['child', 'teen', 'general'])
    assert.equal((await post({ ageMode })).status, 403);
  for (const state of ['independent', 'transfer', 'review', 'diag'])
    assert.equal((await post({ state })).status, 400);
  assert.equal((await post({ question: 'a'.repeat(21000) })).status, 413);
  assert.equal(calls.length, 0);
});
test('fixture tutor only receives scoped lesson and rate is bounded', async (t) => {
  const { post, calls } = await fixture(t);
  for (let i = 0; i < 10; i++) assert.equal((await post()).status, 200);
  assert.equal((await post()).status, 429);
  assert.equal(calls.length, 10);
  assert.ok(!JSON.stringify(calls[0]).includes('private fixture'));
});
test('unusable provider drafts rejected before browser receives them', async (t) => {
  const { post } = await fixture(t);
  assert.equal((await post({ goal: 'Puzzles' }, '/api/pack/draft')).status, 502);
});
test('fixture subject returned as unverified', async (t) => {
  const subject = JSON.parse(readFileSync(new URL('../src/packs.json', import.meta.url))).space;
  const { post } = await fixture(t, {
    provider: async () => Response.json({ output_text: JSON.stringify(subject) }),
  });
  const res = await post({ goal: 'Astronomy' }, '/api/pack/draft');
  assert.equal((await res.json()).pack.status, 'draft-unvalidated');
});
