// Sheet order is explicit so reordering or filtering the catalog cannot move a cover.
import { readFileSync } from 'node:fs';

export function artworkCSS(packs, urlFor) {
  const sheets = JSON.parse(readFileSync('src/art/index.json', 'utf8'));
  const seen = new Set();
  const css = [];
  // 3 columns by 4 rows. Inset a few source pixels to avoid edge bleed at fractional zoom.
  const offset = (index, step, span, inset) =>
    ((index * step + inset) * 100 / (span - step + inset * 2)).toFixed(5) + '%';
  css.push('.cover[data-art]{background-size:304.761905% 409.6%;background-repeat:no-repeat}');
  for (const [sheet, entries] of Object.entries(sheets)) {
    if (entries.length !== 12) throw Error('Expected 12 covers on ' + sheet);
    const selectors = entries.map(([id, title], i) => {
      if (!packs[id]?.school || title !== packs[id].title || seen.has(id))
        throw Error('Check artwork for ' + id + ' on ' + sheet);
      seen.add(id);
      const selector = '[data-art="' + id + '"]';
      const x = offset(i % 3, 512, 1536, 4);
      const y = offset(Math.floor(i / 3), 256, 1024, 3);
      css.push(selector + '{background-position:' + x + ' ' + y + '}');
      return selector;
    });
    const file = 'art/' + sheet + '.webp';
    css.push(selectors.join(',') + '{background-image:url("' + urlFor(file) + '")}');
  }
  for (const p of Object.values(packs))
    if (p.school && !seen.has(p.id)) throw Error('Missing artwork for ' + p.id);
  return css.join('\n');
}
