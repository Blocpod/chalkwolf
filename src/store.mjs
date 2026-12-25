// Opt-in local workspaces. Only opened on the machine running the server.
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, timingSafeEqual, scrypt } from 'node:crypto';
import { promisify } from 'node:util';
const derive = promisify(scrypt);
export function createStore(file, now = Date.now) {
  const sql = new DatabaseSync(file);
  sql.exec(
    'PRAGMA secure_delete=ON; CREATE TABLE IF NOT EXISTS learners (handle TEXT PRIMARY KEY, salt BLOB NOT NULL, verifier BLOB NOT NULL, revision INTEGER NOT NULL, data TEXT NOT NULL)',
  );
  const sessions = new Map();
  let count = 0,
    active = 0,
    at = now();
  function close() {
    sessions.clear();
    sql.close();
  }
  async function execute(action, input, authorization = '') {
    const error = (status) => ({ status, body: { error: 'Cannot complete this request.' } });
    const success = (body) => ({ status: 200, body });
    if (!input || typeof input !== 'object') return error(400);
    for (const [key, session] of sessions) if (now() >= session.expires) sessions.delete(key);
    if (action === 'register' || action === 'login') {
      const { handle, password } = input;
      if (
        typeof handle !== 'string' ||
        !/^[a-zA-Z][a-zA-Z0-9_-]{2,31}$/.test(handle) ||
        typeof password !== 'string' ||
        password.length < 12 ||
        password.length > 128
      )
        return error(400);
      if (now() - at >= 60000) {
        at = now();
        count = 0;
      }
      if (count >= 12 || active >= 2 || sessions.size >= 64) return error(429);
      count++;
      active++;
      try {
        const name = handle.toLowerCase();
        const row = sql.prepare('SELECT * FROM learners WHERE handle=?').get(name);
        const salt = row?.salt || randomBytes(16);
        const hash = await derive(password, salt, 64, {
          N: 32768,
          r: 8,
          p: 3,
          maxmem: 64 * 1024 * 1024,
        });
        if (action === 'register') {
          if (
            row ||
            !sql
              .prepare('INSERT OR IGNORE INTO learners VALUES (?,?,?,0,?)')
              .run(name, salt, hash, 'null').changes
          )
            return error(409);
        } else if (!row || !timingSafeEqual(row.verifier, hash)) return error(401);
        const current = sql.prepare('SELECT * FROM learners WHERE handle=?').get(name);
        if (!current || !timingSafeEqual(current.verifier, hash)) return error(401);
        const token = randomBytes(32).toString('base64url');
        sessions.set(token, { name, expires: now() + 3600000 });
        return success({ token, name, revision: current.revision, data: JSON.parse(current.data) });
      } finally {
        active--;
      }
    }
    const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
    const user = sessions.get(token);
    if (!user) return error(401);
    if (action === 'logout') {
      sessions.delete(token);
      return success({ ok: true });
    }
    if (action === 'save') {
      const { data, revision } = input;
      if (
        !Number.isSafeInteger(revision) ||
        data?.version !== 3 ||
        !data.paths ||
        !data.packs ||
        !Array.isArray(data.notes) ||
        !Array.isArray(data.goals)
      )
        return error(400);
      const update = sql
        .prepare('UPDATE learners SET data=?,revision=revision+1 WHERE handle=? AND revision=?')
        .run(JSON.stringify(data), user.name, revision);
      return update.changes ? success({ revision: revision + 1 }) : error(409);
    }
    if (action === 'delete') {
      if (input.confirm !== user.name || !Number.isSafeInteger(input.revision)) return error(400);
      if (
        !sql.prepare('DELETE FROM learners WHERE handle=? AND revision=?').run(user.name, input.revision)
          .changes
      )
        return error(409);
      for (const [k, v] of sessions) if (v.name === user.name) sessions.delete(k);
      return success({ ok: true });
    }
    return error(404);
  }
  return { execute, close };
}
