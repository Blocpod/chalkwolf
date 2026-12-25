import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/store.mjs';
import { createSchool } from '../server.mjs';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
const person = (handle) => ({ handle, password: randomUUID() });
const login = (x) => 'Bearer ' + x.body.token;
const state = { version: 3, goals: ['private goal'], packs: {}, notes: [], paths: {} };
test('two profiles have isolated records and login cannot select another record', async (t) => {
  const store = createStore(':memory:');
  t.after(store.close);
  const a = person('alpha'),
    b = person('bravo');
  const A = await store.execute('register', a);
  const B = await store.execute('register', b);
  assert.equal((await store.execute('login', person('alpha'))).status, 401);
  assert.equal((await store.execute('save', { data: state, revision: 0 })).status, 401);
  assert.equal(
    (await store.execute('save', { data: state, revision: 0, handle: 'bravo' }, login(A))).status,
    200,
  );
  assert.equal((await store.execute('login', b)).body.data, null);
  assert.deepEqual((await store.execute('login', a)).body.data, state);
  assert.equal((await store.execute('delete', { confirm: 'alpha', revision: 1 }, login(B))).status, 400);
});
test('old revisions, deleted sessions, sign out and expiration are rejected', async (t) => {
  let now = 0;
  const store = createStore(':memory:', () => now);
  t.after(store.close);
  const a = person('alpha'),
    first = await store.execute('register', a),
    other = await store.execute('login', a);
  const save = (client) => store.execute('save', { data: state, revision: 0 }, login(client));
  assert.equal((await save(first)).status, 200);
  assert.equal((await save(other)).status, 409);
  assert.equal((await store.execute('logout', {}, login(other))).status, 200);
  assert.equal((await save(other)).status, 401);
  now = 3600001;
  assert.equal((await save(first)).status, 401);
  const old = await store.execute('login', a);
  assert.equal(
    (await store.execute('delete', { confirm: 'alpha', revision: 1 }, login(old))).status,
    200,
  );
  assert.equal((await save(old)).status, 401);
  assert.equal((await store.execute('login', a)).status, 401);
});
test('workspace route stays inside loopback origin boundary', async (t) => {
  const s = createSchool({ store: createStore(':memory:'), token: '' });
  s.listen(0, '127.0.0.1');
  await once(s, 'listening');
  t.after(() => s.close());
  const base = 'http://127.0.0.1:' + s.address().port;
  for (const [origin, expected] of [
    ['https://example.org', 403],
    [base, 401],
  ]) {
    const r = await fetch(base + '/api/workspaces/save', {
      method: 'POST',
      headers: { origin, 'Content-Type': 'application/json' },
      body: '{}',
    });
    assert.equal(r.status, expected);
  }
});
