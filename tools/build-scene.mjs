#!/usr/bin/env node
// Usage: node tools/build-scene.mjs <story|motion> <id>
// Inlines shared CSS + lib into one self-contained index.html under <kind>/build/<id>/.
import fs from 'node:fs';
import path from 'node:path';

const [kind, id] = process.argv.slice(2);
if (!kind || !id) { console.error('usage: build-scene.mjs <story|motion> <id>'); process.exit(1); }
const cfgPath = kind === 'story' ? 'story/scenes.json' : 'motion/pieces.json';
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const item = (cfg.scenes || cfg.pieces).find(s => s.id === id);
if (!item) { console.error(`unknown id ${id} in ${cfgPath}`); process.exit(1); }

const dir = kind === 'story' ? 'story' : 'motion';
const srcDir = kind === 'story' ? 'scenes' : 'pieces';
const body = fs.readFileSync(path.join(dir, srcDir, `${id}.html`), 'utf8');
const css  = fs.readFileSync(path.join(dir, 'shared', 'base.css'), 'utf8');
const lib  = fs.readFileSync(path.join(dir, 'shared', 'lib.js'), 'utf8');
const w = item.width || 1920, h = item.height || 1080;
const bg = item.transparent ? 'transparent' : '#000';

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${id}</title>
<meta name="viewport" content="width=${w}, height=${h}">
<style>${css}
html,body{background:${bg}}${item.transparent ? '#root{background:transparent!important}' : ''}</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
</head><body>
<div id="root" data-composition-id="${id}" data-start="0" data-duration="${item.duration}" data-width="${w}" data-height="${h}">
${body.split('<script>')[0]}
</div>
<script>${lib}</script>
<script>${body.includes('<script>') ? body.split('<script>').slice(1).join('<script>').replace(/<\/script>\s*$/, '') : ''}</script>
</body></html>`;

const out = path.join(dir, 'build', id);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
// hyperframes project marker (reuses repo-level config so the project resolves like a normal one)
if (fs.existsSync('hyperframes.json')) fs.copyFileSync('hyperframes.json', path.join(out, 'hyperframes.json'));
console.log(`built ${out}/index.html (${item.duration}s @ ${w}x${h})`);
