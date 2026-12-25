import './build.mjs';
import {copyFileSync,mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('dist',{recursive:true});
copyFileSync('index.html','dist/index.html');
copyFileSync('src/icon.svg','dist/favicon.svg');
writeFileSync('dist/status.json', JSON.stringify({ok:false,profiles:false,version:"0.7.0",subjects:264}));
