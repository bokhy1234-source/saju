// 릴스 자막 얹기: node tools/reel.js <원본.mp4> <출력.mp4> <대본.json>
// 대본: { hook, mid, end, menu }  → 0~4초 훅, 4~9초 궁금증, 9~13초 해소, 마지막 2초 fatetok 엔드카드
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const [src, out, js] = process.argv.slice(2), s = JSON.parse(fs.readFileSync(js, 'utf8')), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
const css = `<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@700;900&family=Noto+Sans+KR:wght@500;700&family=Cinzel:wght@700&display=block" rel="stylesheet">
<style>html,body{margin:0;width:1080px;height:1920px;background:transparent}
.cap{position:absolute;left:70px;right:70px;text-align:center;color:#fff;font:900 76px/1.32 'Noto Serif KR';text-shadow:0 4px 24px rgba(0,0,0,.85),0 0 4px rgba(0,0,0,.9);letter-spacing:-.01em}
.top{top:300px}.mid{bottom:520px;font:700 64px/1.4 'Noto Sans KR'}.gold{color:#f0d99a}
.end{position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,#2a2116 0,#0d0b09 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px}
.end b{font:700 120px Cinzel;letter-spacing:.12em;background:linear-gradient(#f6e3a8,#b88a3c);-webkit-background-clip:text;color:transparent}
.end i{font:700 58px 'Noto Sans KR';color:#ece5d6;font-style:normal}.end u{font:500 44px 'Noto Sans KR';color:#c9a45c;text-decoration:none}</style>`;
const page = h => `<html><head>${css}</head><body>${h}</body></html>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const shots = [['hook', `<div class="cap top">${s.hook}</div>`], ['mid', `<div class="cap mid">${s.mid}</div>`], ['end', `<div class="cap mid gold">${s.end}</div>`],
    ['card', `<div class="end"><b>FATETOK</b><i>${s.menu}</i><u>프로필 링크에서 무료로</u></div>`]];
  for (const [n, h] of shots) { await p.setContent(page(h)); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${dir}/${n}.png`, omitBackground: true }); }
  await b.close();
  const D = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]).toString()), C = D - 2.2;
  const t = [[0.3, 4.2], [4.4, Math.min(9, C - 3.6)], [Math.min(9.2, C - 3.4), C]];
  const f = `[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1[b];` +
    ['hook', 'mid', 'end'].map((n, i) => `[${i + 1}]format=rgba,fade=in:st=${t[i][0]}:d=0.35:alpha=1,fade=out:st=${t[i][1] - 0.35}:d=0.35:alpha=1[o${i}]`).join(';') +
    `;[b][o0]overlay=enable='between(t,${t[0][0]},${t[0][1]})'[x0];[x0][o1]overlay=enable='between(t,${t[1][0]},${t[1][1]})'[x1];[x1][o2]overlay=enable='between(t,${t[2][0]},${t[2][1]})'[x2];` +
    `[4]format=rgba,fade=in:st=${C}:d=0.4:alpha=1[o3];[x2][o3]overlay=enable='gte(t,${C})',format=yuv420p[v]`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, ...['hook', 'mid', 'end', 'card'].flatMap(n => ['-loop', '1', '-t', String(D), '-i', `${dir}/${n}.png`]),
    '-filter_complex', f, '-map', '[v]', '-map', '0:a?', '-t', String(D), '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-c:a', 'aac', '-movflags', '+faststart', out]);
  console.log('ok', out, D);
})();
