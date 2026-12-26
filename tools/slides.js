// 그림 슬라이드 릴스: node tools/slides.js <대본.json> <출력.mp4>
// 첫 장면 punch:true → 0.3초 만에 확 다가오는 줌(첫 1초에 시선 잡기)
// 대본: { music?: 'promo/reels/x.mp3', slides: [{ imgs: ['img/buki/F1.jpg', ...] 또는 bg: '전체화면 그림', top, bottom, dur, end }] } → 1080x1920, 살짝 확대 + 장면 전환, 무음(인스타에서 음악 추가)
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const [js, out] = process.argv.slice(2), J = JSON.parse(fs.readFileSync(js, 'utf8')), S = J.slides, dir = fs.mkdtempSync(path.join(os.tmpdir(), 'slides-'));
const root = path.join(__dirname, '..'), uri = f => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,` + fs.readFileSync(path.join(root, f)).toString('base64');
const css = `<link href="https://fonts.googleapis.com/css2?family=Jua&family=Gaegu:wght@700&display=block" rel="stylesheet"><style>
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:linear-gradient(#fff0ea,#ffd3c4);font-family:Jua,sans-serif;color:#5a2e26}
.w{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px;padding:0 70px;text-align:center}
.t{font-size:92px;line-height:1.22}.b{font-size:70px;line-height:1.3;color:#b0564a}.s{font:700 54px Gaegu;color:#8a5a50}
.imgs{display:flex;gap:28px;justify-content:center}.imgs img{background:#fff;border-radius:56px;padding:18px;box-shadow:0 18px 40px -16px rgba(176,86,74,.45);object-fit:cover}
.one img{width:760px;height:auto}.two img{width:440px;height:550px}
.dot{position:absolute;font-size:80px}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.bg~.w{justify-content:flex-start;gap:26px;padding:150px 60px 190px;font-family:'Noto Serif KR',serif;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.85),0 0 3px #000}
.bg~.w .t{font-weight:900;font-size:96px;margin-bottom:auto}.bg~.w .b{font-weight:900;color:#ffe7a8;font-size:74px}.bg~.w .s{font:700 50px 'Noto Serif KR';color:#fff}
.sh{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,0) 32%,rgba(0,0,0,0) 62%,rgba(0,0,0,.6))}</style>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@700;900&display=block" rel="stylesheet">`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [i, s] of S.entries()) {
    const im = (s.imgs || []).map(f => `<img src="${uri(f)}">`).join('');
    await p.setContent(`<html><head>${css}</head><body>${s.bg ? `<div class="bg" style="background-image:url(${uri(s.bg)})"></div><div class="sh"></div>` : '<span class="dot" style="left:60px;top:120px">✨</span><span class="dot" style="right:70px;bottom:140px">💗</span>'}
      <div class="w">${s.top ? `<div class="t">${s.top}</div>` : ''}${im ? `<div class="imgs ${s.imgs.length > 1 ? 'two' : 'one'}">${im}</div>` : ''}${s.bottom ? `<div class="b">${s.bottom}</div>` : ''}${s.small ? `<div class="s">${s.small}</div>` : ''}</div></body></html>`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await p.screenshot({ path: `${dir}/${i}.png` });
  }
  await b.close();
  const T = 0.35, fps = 30;
  S.forEach((s, i) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-loop', '1', '-i', `${dir}/${i}.png`, '-vf',
    `scale=2160:-1,zoompan=z='${s.punch ? `if(lt(on,9),1.3-0.3*on/9,1+0.03*(on-9)/${Math.round(s.dur * fps)})` : `1+0.04*on/${Math.round(s.dur * fps)}`}':d=${Math.round(s.dur * fps)}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=${fps},format=yuv420p`,
    '-t', String(s.dur), '-c:v', 'libx264', '-crf', '20', `${dir}/${i}.mp4`]));
  let f = '', last = '[0:v]', off = 0;
  for (let i = 1; i < S.length; i++) { off += S[i - 1].dur - T; f += `${last}[${i}:v]xfade=transition=fade:duration=${T}:offset=${off.toFixed(2)}[v${i}];`; last = `[v${i}]`; }
  const total = S.reduce((t, s) => t + s.dur, 0) - T * (S.length - 1);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...S.flatMap((_, i) => ['-i', `${dir}/${i}.mp4`]), ...(J.music ? ['-i', path.join(root, J.music)] : ['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo']),
    ...(J.music ? ['-af', `afade=t=in:d=0.5,afade=t=out:st=${(total - 1.5).toFixed(2)}:d=1.5`] : []),
    '-filter_complex', f.slice(0, -1).replace(new RegExp(`\\[v${S.length - 1}\\]$`), '[v]'), '-map', '[v]', '-map', `${S.length}:a`, '-t', total.toFixed(2),
    '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-movflags', '+faststart', out]);
  console.log('ok', out, total.toFixed(1) + 's');
})();
