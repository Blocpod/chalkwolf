"""Exercise the embedded type, header art and catalog without a network connection."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from os import getenv
import json,tempfile
root=Path(__file__).resolve().parents[1]
out=Path(getenv('EVIDENCE') or tempfile.mkdtemp())
out.mkdir(parents=True,exist_ok=True)
packs=json.loads((root/'src/packs.json').read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=getenv('CHROMIUM') or None)
 p=b.new_page(viewport=dict(width=1360,height=1000),reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 p.set_default_timeout(4000)
 p.goto((root/'index.html').as_uri())
 p.evaluate("document.fonts.ready")
 assert p.evaluate('document.fonts.check(\'32px "ChalkWolf Terminal"\') && document.fonts.size===1')
 def hit(a):p.locator('[data-do="'+a+'"]:visible').first.click()
 def check(label):
  assert not errors,errors
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(label,p.viewport_size)
  assert p.evaluate("""[...document.querySelectorAll('h1,h2,h3:not(.bookSplit aside h3):not(.capstone h3),.facInfo strong,.fieldCard strong,.catItem strong,.subjectLine strong,.caption b')].every(el=>getComputedStyle(el).fontFamily.includes('ChalkWolf Terminal'))"""),label
 def shot(name):
  p.mouse.move(0,0);p.screenshot(path=out/(name+'.png'))
 for w in [320,360,375,390,430,551,731,768,850,851,980,981,1020,1160,1280,1360,1680]:
  p.set_viewport_size(dict(width=w,height=1000))
  check('Discover')
  assert p.locator('.brand img').evaluate('a=>a.naturalWidth===896')
  ratio=p.locator('.welcome h1').evaluate('a=>a.getBoundingClientRect().height/parseFloat(getComputedStyle(a).lineHeight)')
  assert 1.95<ratio<2.05,(w,ratio)
  if w in [390,1360]:shot('chalkwolf'+str(w))
 print('Header, font and two-line hero passed at 17 widths',flush=True)
 for w in [1360,390,320,850]:
  p.set_viewport_size(dict(width=w,height=1000))
  hit('Subjects');check('Subjects');shot('subjects'+str(w))
  for view in ['grid','rows']:
   hit('viewMode:'+view)
   seen=set()
   for i in range(11):
    check(i)
    rows=p.locator('.catItem').evaluate_all("""els=>els.map(e=>[e.dataset.do.split(':')[1],e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight])""")
    assert all(x[1]<=1 and x[2]<=1 for x in rows), (w,view,rows)
    assert len(rows)==24
    seen.update(x[0] for x in rows)
    if i<10:hit('catForward')
   assert seen==set(packs)
   hit('filter:0')
  hit('viewMode:grid')
  p.select_option('#catalogDomain',label='Robotics')
  p.select_option('#catalogLevel',label='Expert')
  assert p.locator('.catItem').count()==8
  p.evaluate('window.scrollTo(0,0)')
  shot('filtered'+str(w))
  hit('book:school-robot-48')
  check('Expert')
  hit('Discover')
  for page in ['Today','Missions','Labs','Portfolio','My path','Discover']:
   hit(page);check(page)
  print('264 subjects in two views, filter and major pages passed at',w,flush=True)
 b.close()
