"""Check each rendered cover in the portable and static builds after node publish.mjs."""
from pathlib import Path
from os import getenv
from playwright.sync_api import sync_playwright
import json, tempfile

root = Path(__file__).resolve().parents[1]
out = Path(getenv('EVIDENCE') or tempfile.mkdtemp())
out.mkdir(exist_ok=True, parents=True)
sheets = json.loads((root / 'src/art/index.json').read_text())
expected = {id_: (key, i, title) for key, cells in sheets.items() for i, (id_, title) in enumerate(cells)}
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=getenv('CHROMIUM') or None)
    for build in ('index.html', 'dist/index.html'):
        p = browser.new_page(viewport=dict(width=1360, height=1000), reduced_motion='reduce')
        errors = []
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('requestfailed', lambda r: errors.append(r.url[:80]))
        p.goto((root / build).as_uri())
        p.locator('[data-do="Subjects"]:visible').first.click()
        seen = set()
        for page in range(1, 12):
            rows = p.locator('.catItem .cover').evaluate_all("""async els => Promise.all(els.map(async el=>{
              const s=getComputedStyle(el), src=s.backgroundImage.slice(5,-2);
              const img=new Image(); img.src=src; await img.decode();
              const pos=s.backgroundPosition.split(' ').map(parseFloat);
              const button=el.closest('button');
              return [el.dataset.art, button.dataset.do.split(':')[1],button.querySelector('strong').innerText,
                img.naturalWidth, img.naturalHeight, pos, src.startsWith('data:')?'inline':src.split('/').pop()];
            }))""")
            assert len(rows) == 24
            for art, subject, title, w, h, pos, url in rows:
                assert subject not in seen
                seen.add(subject)
                if page == 1:
                    assert not art
                    continue
                assert art == subject and [w,h]==[1536,1024]
                key, i, name = expected[subject]
                assert name == title
                assert round(pos[0]/50) + 3*round(pos[1]*3/100) == i
                assert (url.startswith(key+'-') if build.startswith('dist/') else url=='inline')
            if page in (2,4,6,8,10):
                p.mouse.move(0,0)
                p.evaluate('window.scrollTo(0,0)')
                p.screenshot(path=out / ('page%d.png'%page))
            if page < 11:
                p.locator('[data-do="catForward"]').first.click()
        assert len(seen) == 264
        p.locator('#catalogQ').fill('Recursion and stacks')
        p.locator('.catItem').first.click()
        assert p.locator('.bookSplit [data-art="school-code-18"]').count()==1
        assert not errors,errors
        print(build, '264 distinct subjects, 240 mapped illustrations and filtered guide passed')
        p.close()
    browser.close()
