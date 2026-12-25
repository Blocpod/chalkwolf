"""Verify the entire path inventory, filter controls, full lesson cycle and project files."""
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
 for width in [1360,390,320,900]:
  p=b.new_page(viewport=dict(width=width,height=956),reduced_motion='reduce')
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:d.accept())
  p.set_default_timeout(5500)
  p.goto((root/'index.html').as_uri())
  def check(a):
   assert not errors,errors
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(a,width,p.evaluate('document.documentElement.scrollWidth'))
  def hit(a):
   p.locator('[data-do="'+a+'"]:visible').first.click()
   check(a)
  def snap(n):
   check(n)
   p.screenshot(path=out/(n+str(width)+'.png'))
  snap('discover')
  if width==1360:
   p.locator('.collegeGrid').evaluate("el=>scrollBy(0,el.getBoundingClientRect().top-173)")
   snap('fields')
  hit('faculty:ai');snap('start')
  if width in [1360,390]:
   seen=set()
   for school in ['ai','ml','ee','robot','code']:
    p.select_option('#degreePick',school)
    for year in range(6):
     hit('year:'+str(year))
     rows=p.locator('.subjectLine').evaluate_all('els=>els.map(e=>e.dataset.do.split(":")[1])')
     assert len(rows)==8
     assert all(packs[r]['school']==school and packs[r]['rank']//8==year for r in rows)
     assert p.locator('[data-do="brief:cap-'+school+'-'+str(year)+'"]').count()>=1
     seen.update(rows)
     if school=='robot' and year==5:snap('robotics')
   assert len(seen)==240
   print(width,'30 levels reached, 240 distinct guides and 30 capstone links',flush=True)
  p.select_option('#degreePick','code')
  hit('year:5');hit('brief:cap-code-5');p.fill('#paperText','Capstone draft')
  hit('degree:school-code-41');hit('book:school-code-48');snap('advanced')
  hit('Subjects');snap('catalog')
  assert '264 subjects' in p.locator('#catalogOutput').inner_text()
  hit('catForward');hit('catBack')
  p.select_option('#catalogLevel','Expert')
  assert '40 subjects' in p.locator('#catalogOutput').inner_text()
  p.fill('#catalogQ','robotics')
  assert '8 subjects' in p.locator('#catalogOutput').inner_text()
  hit('book:school-robot-48');hit('brief:school-robot-48');snap('worksheet')
  if width in [320,900]:
   print(width,'guide, expert filters, capstone, worksheet widths passed',flush=True)
   p.close()
   continue
  hit('Discover');hit('faculty:code');id='school-code-01';hit('book:'+id);snap('guide')
  assert p.locator('.bookSplit details').count()==4
  p.locator('.bookSplit summary').first.click()
  p.fill('[name=response]','-1');p.locator('#calcPractice button').click()
  assert 'Check your steps' in p.locator('#drillFeedback').inner_text()
  p.fill('[name=response]','72');p.locator('#calcPractice button').click()
  assert 'Correct' in p.locator('#drillFeedback').inner_text()
  hit('drillNew')
  hit('brief:'+id);p.fill('#paperText','<b>Code</b> & example')
  for field in p.locator('[data-rubric]').all():field.check()
  assert p.locator('#paperState').inner_text()=='Self-review complete'
  hit('Portfolio');hit('brief:'+id);assert p.input_value('#paperText')=='<b>Code</b> & example'
  hit('book:'+id);hit('pick:'+id);p.locator('#begin button').click();snap('newlesson')
  for c in packs[id]['competencies']:
   hit('practice')
   for k in ['practice','independent','transfer']:
    hit('select:'+str(c[k]['a']));hit('check')
    assert p.locator('.good').count()>0,(c['title'],k,p.locator('main').inner_text()[:300])
    hit('proceed')
   hit('next')
  p.reload();check('resume');hit('faculty:code')
  assert '1 / 48 complete' in p.locator('main').inner_text()
  hit('settings')
  with p.expect_download() as d:hit('backup')
  data=d.value.path().read_bytes()
  assert len(json.loads(data)['assignments'])==2
  hit('reset');hit('settings')
  with p.expect_file_chooser() as fc:hit('restore')
  fc.value.set_files(dict(name='test.json',mimeType='application/json',buffer=data))
  p.wait_for_selector('[data-do="resume:'+id+'"]')
  hit('Portfolio');hit('brief:cap-code-5');assert p.input_value('#paperText')=='Capstone draft'
  hit('Portfolio');hit('brief:'+id);assert p.input_value('#paperText')=='<b>Code</b> & example'
  hit('Discover');hit('faculty:code');hit('year:5');id='school-code-48'
  hit('book:'+id);hit('pick:'+id);p.locator('#begin button').click()
  for c in packs[id]['competencies']:
   hit('practice')
   for k in ['practice','independent','transfer']:
    hit('select:'+str(c[k]['a']));hit('check')
    assert p.locator('.good').count()>0
    if c['id']=='application' and k=='transfer':
     assert 'Twelve healthy workers' in p.locator('main').inner_text()
     snap('case')
    hit('proceed')
   hit('next')
  print(width,'expert case and feedback passed',flush=True)
  print(width,'course completion, reload, grading, filter, drill, self-review, backup and restore passed',flush=True)
  p.close()
 assert not errors,errors
