"""Build ChalkWolf Terminal directly from the H wordmark's pen strokes and matching letter designs.
Run from repository root. Requires Inkscape, Python 3 and fontTools. No installed fonts used.
"""
import subprocess, tempfile, xml.etree.ElementTree as xml
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.agl import UV2AGL

# 68-unit pitch. Centerlines at y=12, 37 and 82. Ink is 13 units wide.
root = xml.parse('src/brand.svg')
base = [p.attrib['d'] for p in root.iter() if p.tag.endswith('path')][-10:]
stems = dict(zip('chalk_wolf',base))
assert len(stems)==9
stems.update({
'b':'M11 12V82H29Q50 82 50 60V58Q50 37 31 37H11',
'd':'M49 12V82H31Q10 82 10 60V58Q10 37 29 37H49',
'e':'M47 82H29Q10 82 10 61V57Q10 37 30 37Q50 37 50 58V59H12',
'g':'M49 37H31Q10 37 10 58Q10 78 31 78H49M49 37V86Q49 104 29 104H15',
'i':'M13 37H31V82M12 82H50M30 12H32',
'j':'M14 37H40V85Q40 104 21 104H10M39 12H41',
'm':'M7 82V37M7 53Q7 37 19 37Q30 37 30 51V82M30 51Q30 37 42 37Q53 37 53 51V82',
'n':'M10 82V37M10 55Q10 37 31 37Q50 37 50 56V82',
'p':'M11 104V37H29Q50 37 50 59V61Q50 82 31 82H11',
'q':'M49 104V37H31Q10 37 10 59V61Q10 82 29 82H49',
'r':'M13 82V37M13 60Q13 37 37 37H50',
's':'M48 37H23Q11 37 11 48Q11 59 24 59H36Q49 59 49 70Q49 82 36 82H12',
't':'M7 37H50M22 19V65Q22 82 41 82H50',
'u':'M10 37V64Q10 82 29 82Q50 82 50 64M50 37V82',
'v':'M10 39L27 82H33L50 39',
'x':'M11 39L49 80M49 39L11 80',
'y':'M10 37V57Q10 76 29 76H49M49 37V84Q49 104 29 104H14',
'z':'M12 37H49L11 82H49',
'A':'M9 81L26 12H34L51 81M14 62H46',
'B':'M10 12H31Q49 12 49 29Q49 46 31 46H10ZM10 46H32Q51 46 51 64Q51 82 32 82H10Z',
'C':'M50 12H33Q10 12 10 36V58Q10 82 33 82H50',
'D':'M10 12H27Q51 12 51 38V56Q51 82 27 82H10Z',
'E':'M50 12H11V82H50M12 46H44',
'F':'M50 12H11V82M12 46H44',
'G':'M50 12H33Q10 12 10 36V58Q10 82 33 82H50V49H33',
'H':'M10 12V82M50 12V82M10 46H50',
'I':'M11 12H49M30 12V82M11 82H49',
'J':'M19 12H49V60Q49 82 27 82Q10 82 10 65',
'K':'M10 12V82M49 14L11 50M22 41L50 80',
'L':'M11 12V82H51',
'M':'M8 82V12L30 54L52 12V82',
'N':'M10 82V12L50 82V12',
'O':'M30 12Q9 12 9 36V58Q9 82 30 82Q51 82 51 58V36Q51 12 30 12Z',
'P':'M11 82V12H30Q51 12 51 32Q51 52 30 52H11',
'Q':'M30 12Q9 12 9 36V58Q9 82 30 82Q51 82 51 58V36Q51 12 30 12ZM34 67L52 88',
'R':'M11 82V12H30Q51 12 51 31Q51 50 30 50H11M31 50L50 80',
'S':'M49 12H28Q10 12 10 29Q10 46 28 46H32Q50 46 50 64Q50 82 32 82H11',
'T':'M7 12H53M30 12V82',
'U':'M10 12V61Q10 82 30 82Q50 82 50 61V12',
'V':'M9 13L26 82H34L51 13',
'W':'M6 12L12 82H17L30 44L43 82H48L54 12',
'X':'M11 14L49 80M49 14L11 80',
'Y':'M9 14L30 49L51 14M30 49V82',
'Z':'M12 12H50L10 82H49',
'0':'M30 12Q9 12 9 36V58Q9 82 30 82Q51 82 51 58V36Q51 12 30 12ZM30 46V48',
'1':'M13 26L33 12V82M12 82H52',
'2':'M10 28Q11 12 30 12Q50 12 50 30Q50 41 37 51L10 74V82H50',
'3':'M12 12H48V17L26 43H31Q50 43 50 62Q50 82 30 82H11',
'4':'M34 13L8 56V60H54M43 39V82',
'5':'M49 12H14L11 43H30Q50 43 50 62Q50 82 30 82H11',
'6':'M46 12H36Q10 12 10 44V61Q10 82 30 82Q50 82 50 62Q50 43 30 43H11',
'7':'M10 12H50V17L20 80',
'8':'M30 12Q11 12 11 29Q11 46 30 46Q49 46 49 29Q49 12 30 12ZM30 46Q9 46 9 64Q9 82 30 82Q51 82 51 64Q51 46 30 46Z',
'9':'M14 82H24Q50 82 50 50V33Q50 12 30 12Q10 12 10 32Q10 51 30 51H49',
'?':'M10 25Q11 12 30 12Q50 12 50 30Q50 40 40 46L30 52V57M29 81H31',
'!':'M30 12V57M29 81H31',
'&':'M51 81L16 38Q11 32 11 25Q11 12 27 12Q43 12 43 25Q43 33 29 42Q8 55 8 66Q8 82 25 82Q44 82 52 56',
'.':'M29 81H31',',':'M33 80L26 96',':':'M29 81H31M29 40H31',';':'M33 80L26 96M29 40H31',
'(':'M43 7Q19 21 19 50Q19 79 43 93',')':'M17 7Q41 21 41 50Q41 79 17 93',
'[':'M44 7H20V93H44',']':'M16 7H40V93H16',
'/':'M11 88L49 7','\\':'M49 88L11 7','-':'M14 56H46','+':'M11 51H49M30 32V70',
'=':'M11 39H49M11 65H49','*':'M30 16V54M13 25L47 45M47 25L13 45',
'’':'M33 12L27 27','‘':'M33 12L27 27',"'":'M30 12V27','"':'M18 12V27M42 12V27',
'·':'M29 54H31','<':'M46 27L13 51L46 75','>':'M14 27L47 51L14 75',
'%':'M10 78L50 16M14 13V20M46 74V81',
'|':'M30 6V94','°':'M30 10A12 12 0 1 0 30 34A12 12 0 1 0 30 10',
'#':'M23 12L15 82M45 12L37 82M9 33H54M6 61H51',
'–':'M7 56H53','−':'M10 51H50','×':'M13 34L47 68M13 68L47 34','÷':'M10 51H50M29 25H31M29 77H31',
'←':'M50 49H10L27 32M10 49L27 66','→':'M10 49H50L33 32M50 49L33 66',
})
for letters,suffix in [('áéíóú','M25 18L38 8'),('àèìòù','M23 8L36 18'),('äëïöü','M17 14H18M42 14H43'),('ñ','M13 16Q20 8 30 14Q39 20 47 12')]:
    for c,s in zip(letters,'n' if letters=='ñ' else 'aeiou'):
        stems[c]=stems[s].replace('M30 12H32','')+suffix
stems['…']='M6 82H7M29 82H30M52 82H53'
stems['¡']='M30 40V85M29 16H31'
stems['¿']='M50 76Q49 89 30 89Q10 89 10 71Q10 61 20 55L30 49V44M29 20H31'
stems['.notdef']='M12 12H48V82H12Z'


def outlines():
    items=[]
    for i,(char,d) in enumerate(stems.items()):
        width={'m':11.5,'W':12,'M':12,'w':13,'e':11.4,'s':11.6,'#':10.4,'&':11.2,'8':12,'°':9}.get(char,13)
        if char in 'éèë': width=11.4
        items.append(f'<path id="g{i}" stroke="#000" stroke-width="{width}" stroke-linecap="square" stroke-linejoin="round" fill="none" d="{d}"/>')
    with tempfile.TemporaryDirectory() as folder:
        src,dst=Path(folder)/'grid.svg',Path(folder)/'out.svg'
        src.write_text('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="140">'+''.join(items)+'</svg>')
        subprocess.run(['inkscape',str(src),'--actions=select-all;object-stroke-to-path','--export-plain-svg','-o',str(dst)],check=True)
        rows={p.attrib['id']:p.attrib['d'] for p in xml.parse(dst).iter() if p.tag.endswith('path')}
        return {char:rows[f'g{i}'] for i,char in enumerate(stems)}

def glyph_name(c):
    if c=='.notdef': return c
    return UV2AGL.get(ord(c),f'uni{ord(c):04X}')

def build():
    paths=outlines()
    paths[' ']=''
    metrics={}
    glyphs={}
    for char,d in paths.items():
        label=glyph_name(char)
        pen=TTGlyphPen(None)
        if d:
            quad=Cu2QuPen(pen,0.72,reverse_direction=True)
            parse_path(d,TransformPen(quad,(10,0,0,-10,40,885)))
        glyph=pen.glyph()
        glyph.recalcBounds(None)
        glyphs[label]=glyph
        metrics[label]=(680,glyph.xMin)
    f=FontBuilder(1200,isTTF=True)
    f.setupGlyphOrder(['.notdef','space']+sorted(set(glyphs)-{'space','.notdef'}))
    f.setupCharacterMap({ord(k):glyph_name(k) for k in paths if k!='.notdef'}|{160:'space',0x2011:'hyphen',0x2010:'hyphen'})
    f.setupGlyf(glyphs)
    f.setupHorizontalMetrics(metrics)
    f.setupHorizontalHeader(ascent=950,descent=-250,lineGap=0)
    f.setupNameTable({'familyName':'ChalkWolf Terminal','styleName':'Regular','uniqueFontIdentifier':'CW-TM-1.0','fullName':'ChalkWolf Terminal','psName':'ChalkWolfTerminal-Regular','version':'Version 1.000'})
    f.setupOS2(sTypoAscender=950,sTypoDescender=-250,sTypoLineGap=0,usWinAscent=950,usWinDescent=250,sCapHeight=830,sxHeight=580,usWeightClass=400,fsType=0)
    f.setupPost(isFixedPitch=1)
    f.setupMaxp()
    f.font['head'].created=f.font['head'].modified=3800000000
    f.font.recalcTimestamp=False
    f.save('type/ChalkWolf-Terminal.ttf')
    f.font.flavor='woff'
    f.save('src/terminal.woff')
    print(len(glyphs),'glyphs')

if __name__=='__main__':
    build()
