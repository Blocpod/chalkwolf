"""Standalone labs and local account journeys with throwaway data."""
import os,json,tempfile,subprocess,secrets
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('EVIDENCE',tempfile.mkdtemp()))
out.mkdir(exist_ok=True,parents=True)
answers=json.loads((root/'tests/solutions.json').read_text())
errors=[]
with sync_playwright() as pw,tempfile.TemporaryDirectory() as home:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
 def open_page(url,width):
  p=b.new_page(viewport={'width':width,'height':920})
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:d.accept())
  p.set_default_timeout(4000)
  p.goto(url)
  return p
 def hit(action):
  p.locator('[data-do="'+action+'"]:visible').first.click()
  assert not errors,errors
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(action,p.title())
 def snap(name):
  p.evaluate("document.querySelector('#toast').textContent=''")
  p.screenshot(path=out/(name+'.png'))
 def solve(key,level):
  for i,x in enumerate(answers[key][level]):
   if key in ['ecology','reading','spanish','agents']:hit('push:'+str(x))
   else:p.locator('[data-meter="'+str(i)+'"]').fill(str(x))
  hit('assess')
  assert p.locator('#workNote').is_visible(),(key,level)
  if level==0:p.fill('#workNote','My result for '+key+' <safe text>')
  hit('archive')
 print('Chromium',b.version,flush=True)
 p=open_page((root/'index.html').as_uri(),1360)
 hit('Labs');snap('labs');hit('project:space');snap('orbit')
 hit('assess');assert p.locator('#verdict .bad').count()==1
 hit('clue');hit('pause');hit('pause')
 solve('space',0);hit('Today');snap('plan')
 hit('project:space');solve('space',1)
 hit('Labs');hit('project:space');solve('space',2)
 print('Orbit 3/3, pause and hint passed',flush=True)
 for key in list(answers)[1:]:
  for level in range(3):
   hit('Labs');hit('project:'+key)
   if level==0:snap(key)
   solve(key,level)
  print(key,'3/3 passed',flush=True)
 p.reload();hit('Portfolio');assert p.locator('.artifact').count()==72
 assert '<safe text>' in p.locator('main').inner_text();snap('portfolio')
 hit('reopen:0');assert p.locator('#workNote').is_visible()
 p.close()
 p=open_page((root/'index.html').as_uri(),390);hit('Labs');snap('mobile-labs')
 hit('project:color');snap('mobile-color');solve('color',0)
 hit('Labs');hit('project:reading');solve('reading',0)
 hit('Today');snap('mobile-plan')
 p.close()
 proc=subprocess.Popen(['node','server.mjs','--profiles'],cwd=root,env={**os.environ,'HOME':home,'PORT':'18788','OPENAI_API_KEY':''},stdout=subprocess.PIPE)
 try:
  assert proc.stdout.readline()
  base='http://127.0.0.1:18788/'
  password=secrets.token_urlsafe(24)
  def sign(who,mode):
   hit('profile');hit('account');p.fill('input[name=handle]',who);p.fill('input[name=password]',password)
   p.locator('#login button[value='+mode+']').click()
   p.wait_for_selector('[data-do=sync]')
  p=open_page(base,1240);sign('alice','register');first=p
  hit('Labs');hit('project:space');solve('space',0);hit('sync')
  p.get_by_text('Profile saved',exact=True).wait_for()
  assert p.evaluate("localStorage.length")==0
  p=open_page(base,390);sign('alice','login');hit('Portfolio')
  assert p.locator('.artifact').count()==1
  hit('Today');hit('minutes:20');hit('sync');p.get_by_text('Profile saved',exact=True).wait_for()
  hit('account');hit('signout');sign('lin','register');hit('Portfolio')
  assert p.locator('.artifact').count()==0
  p=first;hit('Today');hit('minutes:30');hit('sync')
  p.get_by_text('A newer copy exists.',exact=False).wait_for()
  print('Account save, second browser login, no guest copy, other user isolation and stale save rejection passed')
  assert not errors,errors
 finally:proc.terminate();proc.wait()

 p=open_page((root/'index.html').as_uri(),390);hit('Notes');hit('sample')
 p.locator('#prepareDeck button').first.click()
 p.locator('#drafts input[name=question]').first.fill('Capital of Japan?')
 p.locator('#editCards button.primary').click();snap('recall')
 p.fill('#recall input','Tokyo');p.locator('#recall button.primary').click()
 assert 'You remembered.' in p.locator('main').inner_text()
 hit('another');hit('reveal');assert '10 minutes' in p.locator('main').inner_text()
 p.reload();hit('Notes');assert '1 due' in p.locator('main').inner_text()
 hit('editDeck:0');hit('extraCard');p.locator('#drafts input[name=question]').last.fill('Question');p.locator('#drafts input[name=answer]').last.fill('Answer')
 p.locator('#editCards button.primary').click();hit('Notes')
 assert '4 cards' in p.locator('main').inner_text()
 hit('eraseDeck:0');assert not p.locator('[data-do="study:0"]').count()
 print('Deck creation, recall, reschedule, reload, edit and removal passed')
