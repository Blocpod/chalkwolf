import { page } from './build.mjs';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

mkdirSync('dist/art', { recursive: true });
const html = page(file => {
  const bytes = readFileSync('src/' + file);
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  const url = file.replace('.webp', '-' + hash + '.webp');
  writeFileSync('dist/' + url, bytes);
  return url;
});
writeFileSync('dist/index.html', html);
copyFileSync('src/icon.svg', 'dist/favicon.svg');
writeFileSync('dist/status.json', JSON.stringify({ok:false,profiles:false,version:'0.7.1',subjects:264}));
