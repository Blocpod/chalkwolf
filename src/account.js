let account = null,
  hasStore = false,
  editNumber = 0;
function syncNotice() {
  if (account)
    $('#notice').innerHTML =
      `<div class="row"><span>${esc(account.name)} · ${account.clean === editNumber ? 'Saved on this computer' : 'Changes are in this tab'}</span><div class="actions">${btn('Save progress', 'sync', 'chip')}${btn('Account', 'account', 'chip')}</div></div>`;
}
window.addEventListener('beforeunload', (e) => {
  if (account && account.clean !== editNumber) {
    e.preventDefault();
    e.returnValue = true;
  }
});
async function storeCall(action, input = {}, client = account) {
  const r = await fetch('/api/workspaces/' + action, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(client ? { Authorization: 'Bearer ' + client.token } : {}),
    },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(10000),
  });
  if (!r.ok)
    throw Error(
      r.status === 409
        ? action === 'register'
          ? 'Name unavailable. Choose another.'
          : 'A newer copy exists. Export your backup before signing in again.'
        : r.status === 401
          ? client
            ? 'Session expired. Download a backup and sign in again.'
            : 'Check the name and passphrase.'
          : r.status === 429
            ? 'Too many attempts. Try again later.'
            : 'Unable to save or open this profile.',
    );
  return r.json();
}
function accountDialog() {
  dialog(
    'Local profiles',
    !hasStore
      ? '<p>Browser mode saves one learner on this device. To use separate sign-ins on this computer, run node server.mjs --profiles from the source package and open the local address.</p>'
      : account
        ? `<p>Signed in as <b>${esc(account.name)}</b>. Save before switching browsers. Sign out when finished. Sessions last an hour.</p>${btn('Save progress', 'sync', 'primary') + btn('Download backup', 'backup') + btn('Sign out', 'signout') + btn('Delete this profile', 'deleteAccount', 'link')}`
        : `<p>Use a nickname on this computer. Browser progress stays separate. New profiles start empty. To move your current work, download a backup first and restore it after signing in.</p>
 <form id="login" class="stack"><label>Profile name<input name="handle" required minlength="3" maxlength="32" pattern="[a-zA-Z][a-zA-Z0-9_\\-]{2,31}" autocomplete="username" placeholder="Start with a letter"></label>
 <label>Passphrase<input name="password" required type="password" minlength="12" maxlength="128" placeholder="At least 12 characters" autocomplete="current-password"></label>
 <div class="actions"><button value="login" class="primary">Sign in</button><button value="register" class="secondary">Create profile</button></div></form>
 <small>Only use test data. There is no password recovery. Records are readable by the owner of this computer.</small>`,
  );
}
function leaveAccount() {
  draftDeck = recallResult = null;
  account = null;
  db = blank();
  packs = registry(db);
  searchText = '';
  ai = false;
  blocked = false;
  $('#notice').textContent = '';
  try {
    const data = localStorage.getItem(key);
    if (data) restore(JSON.parse(data));
  } catch {
    blocked = true;
    save();
  }
  show('Discover');
}
document.addEventListener('submit', async (e) => {
  if (e.target.id !== 'login' || account) return;
  e.preventDefault();
  const form = e.target,
    d = Object.fromEntries(new FormData(form));
  const action = e.submitter?.value || 'login';
  form.querySelectorAll('button').forEach((b) => (b.disabled = true));
  try {
    const result = await storeCall(action, d);
    if (!form.isConnected || !modal.open) return;
    draftDeck = recallResult = null;
    restore(result.data ?? blank());
    account = { name: result.name, token: result.token, revision: result.revision, clean: editNumber };
    searchText = '';
    syncNotice();
    show('Today');
  } catch (err) {
    toast(err.message);
  } finally {
    form.querySelectorAll('button').forEach((b) => (b.disabled = false));
  }
});
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-do]'),
    a = b?.dataset.do;
  if (a === 'account') return accountDialog();
  if (!account || !['sync', 'signout', 'deleteAccount'].includes(a)) return;
  const session = account,
    n = editNumber;
  if (session.saving) return;
  session.saving = true;
  try {
    if (a === 'sync') {
      const result = await storeCall('save', { revision: session.revision, data: db });
      if (account !== session) return;
      session.revision = result.revision;
      session.clean = n;
      syncNotice();
      toast('Profile saved');
    } else {
      if (a === 'deleteAccount') {
        if (!confirm('Permanently delete this profile and its saved work on this server?')) return;
        await storeCall('delete', { confirm: session.name, revision: session.revision });
      } else {
        if (n !== session.clean && !confirm('Sign out and discard unsaved changes?')) return;
        try {
          await storeCall('logout');
        } catch {
          /* The token is held in this tab only. */
        }
      }
      if (session === account) leaveAccount();
    }
  } catch (err) {
    toast(err.message);
  } finally {
    session.saving = false;
  }
});
