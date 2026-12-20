// 인스타 게시물 이미지 만들기: node tools/posts.js → promo/posts/<게시물>-<번호>.jpg
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const out = path.join(__dirname, '../promo/posts'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'posts.html'));
  const posts = await p.evaluate(() => window.make());
  for (const [k, list] of Object.entries(posts)) list.forEach((u, i) => fs.writeFileSync(path.join(out, `${k}-${i + 1}.jpg`), Buffer.from(u.split(',')[1], 'base64')));
  console.log(Object.entries(posts).map(([k, l]) => `${k}:${l.length}`).join(' '));
  await b.close();
})();
