import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync(process.env.MAKEFUN_INPUT_DIR ?? '/input')[0];
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR ?? '/output') + '/' + file.slice(0, -3) + '.out', readFileSync((process.env.MAKEFUN_INPUT_DIR ?? '/input') + '/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
