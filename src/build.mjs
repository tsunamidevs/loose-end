// npm install && npm run build : writes ../app.js (the game) and ../keepsake/work.js (loaded only when somebody asks for a photo)
import { buildSync } from 'esbuild'; import { fileURLToPath } from 'url';
const here = f => fileURLToPath(new URL(f, import.meta.url)), o = { bundle: true, minify: true, logLevel: 'warning', legalComments: 'eof' };
buildSync({ ...o, entryPoints: [here('main.js')], format: 'esm', target: 'chrome80', outfile: here('../app.js') }); // chrome80: old headset browsers
buildSync({ ...o, entryPoints: [here('keepwork.js')], format: 'iife', target: 'es2020', outfile: here('../keepsake/work.js') });
