// 인스타용 2027 띠별 운세 카드 12장 만들기: node tools/tti-cards.js → promo/2027-tti/*.jpg
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const out = path.join(__dirname, '../promo/2027-tti'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'tti-cards.html'));
  await p.evaluate(() => document.fonts.ready);
  const cards = await p.evaluate(() => window.make());
  cards.forEach((c, i) => fs.writeFileSync(path.join(out, `${String(i + 1).padStart(2, '0')}-${c.name}띠.jpg`), Buffer.from(c.url.split(',')[1], 'base64')));
  console.log(cards.length, 'cards →', out);
  await b.close();
})();
