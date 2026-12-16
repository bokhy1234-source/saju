// 랜드마크 → Face.measure → 분위수 (정면·입 다문 얼굴만)
const fs = require('fs'), F = require('../../face.js');
const rows = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n').map(JSON.parse);
const keep = rows.filter(r => Math.abs(r.yaw) < 12 && Math.abs(r.pitch) < 15);
const all = keep.map(r => ({ g: r.g, m: F.measure(r.lm.map(([x, y]) => ({ x, y })), r.w, r.h) }));
const ms = all.filter(x => x.m.open < 0.02);
const q = (arr, p) => { const s = arr.slice().sort((a, b) => a - b); return s[Math.floor(p * (s.length - 1))]; };
console.log('all', rows.length, 'frontal', keep.length, 'closed mouth', ms.length, 'F', ms.filter(x => x.g.endsWith('F')).length);
const keys = Object.keys(ms[0].m);
const out = {};
for (const k of keys) {
  const a = ms.map(x => x.m[k]);
  out[k] = [0.25, 0.5, 0.75].map(p => +q(a, p).toFixed(4));
  console.log(k.padEnd(9), [0.1, 0.25, 0.5, 0.75, 0.9].map(p => q(a, p).toFixed(3)).join(' '));
}
for (const g of ['M', 'F']) { const s = ms.filter(x => x.g.endsWith(g)); console.log(g, ['ratio', 'jaw', 'eye', 'nose', 'mouth', 'lips'].map(k => k + ' ' + q(s.map(x => x.m[k]), 0.5).toFixed(3)).join(' ')); }
console.log('open p90 of all', q(all.map(x => x.m.open), 0.5).toFixed(3), q(all.map(x => x.m.open), 0.9).toFixed(3));
fs.writeFileSync(process.argv[3], JSON.stringify({ n: ms.length, q: out }));
