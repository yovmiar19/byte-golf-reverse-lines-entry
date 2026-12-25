import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const s = Array.from(readFileSync((process.env.MAKEFUN_INPUT_DIR || '/input') + '/' + readdirSync(process.env.MAKEFUN_INPUT_DIR || '/input')[0], 'utf8')).reverse().join('');
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR || '/output') + '/' + readdirSync(process.env.MAKEFUN_INPUT_DIR || '/input')[0].slice(0, -3) + '.out', s.split('\n').reverse().join('\n') + (s && !s.startsWith('\n') ? '\n' : ''));
