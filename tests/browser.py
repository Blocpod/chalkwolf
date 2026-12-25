"""Optional browser checks. Requires Playwright and Chrome or Chromium."""
import os,json,tempfile,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('EVIDENCE',tempfile.mkdtemp()))
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,headless=True)
 print('Chromium',b.version)
 errors=[]
 def launch(url,width):
  global p
  p=b.new_page(viewport={'width':width,'height':860},reduced_motion='reduce')
  p.set_default_timeout(2500)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:d.accept())
  p.goto(url)
  print(width, 'load ms',p.evaluate('performance.getEntriesByType("navigation")[0].loadEventEnd'))
 def click(act):
  p.locator('[data-do="'+act+'"]:visible').last.click()
  check()
 def check():
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(p.title(),p.viewport_size)
  assert not errors,errors
 def snap(name):
  p.screenshot(path=out/(name+'.png'))
 def answer(t):
  p.locator('.choice').filter(has_text=t).first.click()
  click('check')
  assert p.locator('.good').count()>0
  click('proceed')
 for w in [1360,390]:
  launch((root/'index.html').as_uri(),w);check();snap('home'+str(w))
  click('pick:algebra');p.locator('#begin button').click();check();snap('lesson'+str(w))
  p.locator('#slider').press('ArrowRight');assert '49 × 5' in p.locator('#out').inner_text()
  p.locator('#local input').fill('estimate');p.locator('#local button').click();assert 'estimate' in p.locator('#localReply').inner_text().lower()
  click('practice');click('hint');snap('quiz'+str(w))
  answer('1,200');p.reload();click('resume:algebra');assert 'friendly' in p.locator('main').inner_text()
  answer('1000');answer('1,000');click('next');click('My path');snap('path'+str(w))
  assert 'Review' in p.locator('main').inner_text()
  click('Portfolio');p.locator('textarea').fill('<i>My math note</i>');p.locator('#reflect button').click()
  assert '<i>My math note</i>' in p.locator('main').inner_text()
  click('Discover');p.locator('.query').fill('2x + 3 = 15');p.locator('.query').press('Enter')
  assert 'x = 6' in p.locator('main').text_content()
  click('Discover');p.locator('.query').fill('I want to learn Spanish');p.locator('.query').press('Enter')
  click('start:spanish');p.select_option('select','some');p.locator('#begin button').click()
  for i in range(4):click('unsure')
  click('My path');click('resume:algebra');assert 'Operation fluency' in p.locator('main').inner_text()
  click('settings')
  with p.expect_download() as dl:click('backup')
  file=dl.value.path()
  data=json.loads(file.read_text())
  assert len(data['paths']['algebra']['history'])==3
  click('reset')
  click('settings')
  with p.expect_file_chooser() as fc:click('restore')
  fc.value.set_files({'name':'test.json','mimeType':'application/json','buffer':file.read_bytes()})
  p.wait_for_selector('[data-do="resume:algebra"]')
  click('Portfolio');assert 'My math note' in p.locator('main').inner_text()
  click('Discover');click('Subjects');click('filter:1');click('pick:numbers');p.locator('#begin button').click();check()
  click('profile');p.select_option('select','child');p.locator('[name=large]').check();p.locator('#prefs button').click();check()
  click('Discover');check()
  print('Passed practice, hint, slider, reload, transfer, review date, placement, switching, reflection, restore, filtering and larger type at',w)
  p.close()
 proc=subprocess.Popen(['node','server.mjs'],cwd=root,env={**os.environ,'PORT':'18787','OPENAI_API_KEY':''},stdout=subprocess.PIPE)
 try:
  assert proc.stdout.readline()
  launch('http://127.0.0.1:18787/',810)
  for w in [320,375,730,731,768,820,978,1024,1440]:
   p.set_viewport_size(dict(width=w,height=844));check()
  click('pick:space');p.locator('#begin button').click();click('practice');click('select:1');click('check');click('proceed')
  assert 'Try another approach' in p.locator('main').inner_text()
  click('settings');assert 'Offline' in p.locator('dialog').inner_text()
  with p.expect_file_chooser() as fc:click('import')
  fc.value.set_files({'name':'invalid.json','mimeType':'application/json','buffer':b'{}'})
  p.get_by_text('Could not load file',exact=False).wait_for()
  click('close');click('Discover');p.locator('.query').fill('saxophone');p.locator('.query').press('Enter');click('goal')
  assert 'saxophone' in p.locator('main').inner_text()
  click('settings')
  with p.expect_file_chooser() as fc:click('restore')
  fc.value.set_files({'name':'v2.json','mimeType':'application/json','buffer':json.dumps(dict(schema=2,activePackId='algebra',learner=dict(goal='Prior goal'),evidence=[dict(compTitle='Prior lesson',time=0)])).encode()})
  p.wait_for_selector('[data-do="resume:algebra"]');click('Portfolio')
  assert 'Prior lesson' in p.locator('main').text_content()
  print('Offline question, saved goal, previous evidence migration passed')
  print('Server rendered, recovery, invalid file, offline and widths 320–1440 passed')
 finally:proc.terminate();proc.wait()
 assert not errors,errors
