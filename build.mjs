import { artworkCSS } from './artwork.mjs';
import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { normalizePack, validatePack, fullSet } from './src/core-engine.mjs';
const source = (x) => read('src/' + x, 'utf8');
import { compileCollege, colleges } from './src/syllabus.mjs';
const packs = JSON.parse(source('core-packs.json'));
for (const k of Object.keys(colleges))
  Object.assign(
    packs,
    compileCollege(k, source('curriculum/' + k + '.txt'), source('curriculum/' + k + '.notes')),
  );
const experts = {};
for (const row of source('curriculum/expert.txt').trim().split(/\r?\n/)) {
  const [k, method, q, right, wrong1, wrong2, explanation] = row.split('|');
  const num = (experts[k] = (experts[k] || 40) + 1);
  const pack = packs['school-' + k + '-' + num],
    c = pack.competencies[3];
  if (!explanation || num > 48) throw Error(row);
  const a = num % 3,
    choices = [wrong1, wrong2];
  choices.splice(a, 0, right);
  c.transfer = { q: pack.title + ' · ' + q, choices, a, explanation };
  c.lesson = method + ' ' + pack.insight;
  c.title = 'Applied calculation and case analysis';
  c.key = method;
}
if (Object.keys(colleges).some((k) => experts[k] !== 48)) throw Error('Incomplete expert sequence');
if (Object.keys(packs).length !== 264) throw Error('Subject count');
write('src/packs.json', JSON.stringify(packs, null, 2));
for (const p of Object.values(packs)) {
  validatePack(normalizePack(p));
  if (!p.competencies.every(fullSet)) throw Error('Incomplete assessment');
}
let css = (
  source('style.css') +
  source('experience.css') +
  source('engineering.css') +
  source('campus.css') +
  source('academy.css') +
  source('terminal.css')
).replace(
  /@(atlas|covers|more|mind|volt|field1|field2|schools)@/g,
  (_, name) => 'data:image/webp;base64,' + read('src/' + name + '.webp').toString('base64'),
);
const embedded = (file, type) => 'data:' + type + ';base64,' + read('src/' + file).toString('base64');
css = css.replace('@terminal@', embedded('terminal.woff', 'font/woff'));
let js =
  (
    source('syllabus.mjs') +
    '\n' +
    source('net.mjs') +
    '\n' +
    source('mix.mjs') +
    '\n' +
    source('fields.mjs') +
    '\n' +
    source('core-engine.mjs') +
    '\n' +
    source('technical.mjs') +
    '\n' +
    source('projects.mjs').replace(/^import [^;]+;/gm, '') +
    '\n' +
    source('recall.mjs')
  ).replace(/^export /gm, '') +
  '\nconst built=' +
  JSON.stringify(packs).replaceAll('<', '\\u003c') +
  ';\n' +
  source('symbols.js') +
  '\n' +
  source('account.js') +
  '\n' +
  source('app.js').replace('@brand@', embedded('brand.svg', 'image/svg+xml')) +
  '\n' +
  source('workshop.js') +
  '\n' +
  source('today.js') +
  '\n' +
  source('notes.js') +
  '\n' +
  source('instruments.js') +
  '\n' +
  source('campus.js') +
  '\n' +
  source('academy.js') +
  '\n' +
  source('gallery.js') +
  '\n' +
  source('playground.js') +
  '\n' +
  source('mix.js') +
  '\nshow();connect();';
export function page(urlFor) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ChalkWolf · Discover</title><link rel="icon" href="${embedded('icon.svg', 'image/svg+xml')}"><style>${css}
${artworkCSS(packs, urlFor)}</style></head><body><header></header><div id="notice" role="status"></div><main tabindex="-1"></main><dialog aria-labelledby="heading"></dialog><div id="toast" role="status"></div><script>'use strict';\n${js}</script></body></html>`;
}
write('index.html', page(file => embedded(file, 'image/webp')));
