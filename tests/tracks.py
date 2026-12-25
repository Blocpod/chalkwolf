"""Exercise track discovery, preview every lesson, search and persistent experiments."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,tempfile,json
root=Path(__file__).resolve().parents[1]
out=Path(os.getenv('EVIDENCE') or tempfile.mkdtemp())
out.mkdir(parents=True,exist_ok=True)
packs=json.loads((root/'src/packs.json').read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
 errors=[]
 for width in [1360,390]:
  p=b.new_page(viewport=dict(width=width,height=956),reduced_motion='reduce')
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_default_timeout(3500)
  p.goto((root/'index.html').as_uri())
  def hit(a):
   p.locator('[data-do="'+a+'"]:visible').first.click()
   assert not errors,errors
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(a,width)
  def snap(n):
   p.screenshot(path=out/(n+str(width)+'.png'))
  hit('track:ai');snap('engineering')
  assert p.locator('.subjectBlock').count()==6
  hit('track:ee');snap('electrical')
  if width==1360:
   for track in ['ai','ee']:
    hit('track:'+track)
    for card in p.locator('.subjectBlock').all():
     card.locator('summary').click()
     for link in card.locator('details button').all():
      link.click()
      assert p.locator('dialog').is_visible()
      assert link.inner_text() in p.locator('dialog').inner_text()
      hit('close')
     card.locator('summary').click()
   print('All 72 quick lessons opened from the track pages.',flush=True)
  hit('project:circuits');snap('circuit')
  hit('track:ee');hit('track:ai');hit('project:ml');snap('model')
  p.get_by_text('Show the calculations',exact=True).click()
  hit('stepModel:forward');assert 'Update 3' in p.locator('#mathDetail').inner_text()
  hit('stepModel:back');assert 'Update 2' in p.locator('#mathDetail').inner_text()
  p.locator('[data-meter="0"]').fill('25')
  p.locator('[data-meter="1"]').fill('5')
  hit('assess');hit('archive');p.reload();hit('track:ai')
  assert '1 / 18 challenges' in p.locator('main').inner_text()
  hit('pick:ml');p.locator('#begin button').click()
  hit('track:ai')
  for query,key in [('machine learning','ml'),('electrical','circuits'),('AI','agents'),('LLM','language'),('RAG','language'),('ML','ml')]:
   hit('Discover');p.fill('.query',query);p.locator('.query').press('Enter')
   assert p.locator('[data-do="start:'+key+'"]').count(),(query,key)
  for key in list(packs)[12:24]:
   hit('Labs');hit('project:'+key)
   assert p.locator('#projection').is_visible()
   if key!='agents':
    p.get_by_text('Show the calculations',exact=True).click()
    assert p.locator('#mathDetail').inner_text().strip()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print(width,'track switching, challenge save and restore, lesson, search aliases and technical labs passed',flush=True)
  p.close()
 assert not errors,errors
