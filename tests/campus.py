"""Synthetic browser journeys for missions, model training and cross-subject mixes."""
import os,tempfile,json,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=Path(os.getenv('EVIDENCE') or tempfile.mkdtemp())
out.mkdir(exist_ok=True,parents=True)
answers=[[3,10],[4,9],[8,5],[4,10],[7,5],[3,10],[4,10],[5,10],[4,10],[5,10],[8,3],[10,6]]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
 errors=[]
 for w in [1360,390]:
  p=b.new_page(viewport=dict(width=w,height=950),reduced_motion='reduce')
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:d.accept())
  p.set_default_timeout(4000)
  p.goto((root/'index.html').as_uri())
  def hit(k):
   p.locator('[data-do="'+k+'"]:visible').first.click()
   assert not errors,errors
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(k,w)
  def snap(n):
   p.mouse.move(0,0);p.evaluate("document.querySelector('#toast').textContent='';window.scrollTo(0,0)")
   p.screenshot(path=out/(n+str(w)+'.png'))
  def send(val):
   p.fill('#fieldSolve input',str(val));p.click('#fieldSolve button.primary')
  hit('Labs');hit('Network');hit('width:0');hit('epochs:500')
  assert '3 / 4 correct' in p.inner_text('main')
  hit('width:4');hit('epochs:500');assert '4 / 4 correct' in p.inner_text('main')
  snap('neural-demo');hit('saveNet');hit('epochs:0')
  p.reload();hit('Portfolio');hit('loadNet');assert '500 of 3,000' in p.inner_text('main')
  print(w,'neural network training, reset and restore passed',flush=True)
  hit('Missions');hit('fieldFilter:1');assert p.locator('.fieldCard').count()==2
  hit('fieldFilter:0');hit('mission:0');hit('fieldTask:0');hit('fieldHint')
  send('wrong');assert 'digits' in p.inner_text('#fieldError')
  send(4);assert p.locator('.good').count()
  hit('fieldNext');send(-1);assert 'Your answer' in p.inner_text('main')
  hit('fieldAgain');hit('fieldReveal');hit('fieldAgain');hit('mission:0')
  assert '1 of 12 checks' in p.inner_text('main').lower(),p.inner_text('main')
  for i,pair in enumerate(answers if w==1360 else answers[:1]):
   hit('Missions');hit('mission:'+str(i));hit('Design')
   p.click('#fieldBuild button');assert 'Short by' in p.inner_text('#designStatus')
   for j,val in enumerate(pair):p.locator('[data-design="'+str(j)+'"]').fill(str(val))
   p.fill('#fieldMemo','I traded time for power. <b>Test</b>')
   p.click('#fieldBuild button');assert '<b>Test</b>' in p.inner_text('.fieldNote')
  p.reload();hit('Portfolio');hit('fieldReport:0');assert 'I traded' in p.inner_text('.fieldNote')
  print(w,'designs, wrong answers, hints, disclosure, escaping, saving and replay passed',flush=True)
  hit('Missions');hit('Vision');hit('vK:3');hit('vScale:2');hit('vTool:0')
  p.fill('[name=x]','2');p.fill('[name=y]','6');p.click('#vCoord button')
  assert '10 training examples' in p.inner_text('main')
  hit('vSave');hit('vSet:1');hit('vK:9');assert '0 / 8' in p.inner_text('main')
  hit('vK:3');assert '8 / 8' in p.inner_text('main');snap('xor')
  hit('visionRestore');assert '10 training examples' in p.inner_text('main')
  hit('Discover');hit('Mixes');hit('mixExample:0');hit('makeMix');snap('mix')
  p.locator('.mixChoice').first.click();hit('MixPrint');assert 'Practice key' in p.inner_text('main')
  hit('settings')
  with p.expect_download() as dl:hit('backup')
  data=dl.value.path().read_bytes()
  assert json.loads(data)['mixes'][0]['list'][0]['tries']==1
  hit('reset');hit('settings')
  with p.expect_file_chooser() as fc:hit('restore')
  fc.value.set_files(dict(name='restore.json',mimeType='application/json',buffer=data))
  p.wait_for_selector('[data-do="mission:0"]')
  hit('Portfolio');hit('visionRestore');assert '10 training examples' in p.inner_text('main')
  hit('Discover');hit('Mixes');hit('openMix:0');hit('mixReset');hit('Mixes');hit('removeMix:0')
  assert not p.locator('[data-do="openMix:0"]').count()
  assert not errors,errors
  print(w,'classifier, dataset swap, checkpoint, mix, guide, reset, export and restore passed',flush=True)
  p.close()
