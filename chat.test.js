const test = require('node:test'), assert = require('node:assert');
const S = require('./engine'), C = require('./chat');
const place = { lon: 126.98, tz: 'Asia/Seoul' };

test('AI 정보표에 엔진이 계산한 명식·대운·세운이 그대로 들어감', () => {
  const c = S.chart({ year: 1990, month: 6, day: 15, hour: 13, minute: 20, place, gender: 'M' });
  const f = C.facts(c, new Date(2026, 11, 17));
  for (const p of Object.values(c.pillars)) assert.ok(f.includes(p));
  for (const d of c.daYun) assert.ok(f.includes(d.ganZhi));
  assert.match(f, /2027 丁未/);
  assert.equal((f.match(/\[월운 12개월\].*/)[0].match(/ \/ /g) || []).length, 11);
});

test('시 모름이어도 정보표와 캐릭터 프롬프트가 만들어짐', () => {
  const c = S.chart({ year: 1995, month: 3, day: 2, place, gender: 'F' });
  assert.match(C.facts(c), /시 모름/);
  for (const k of Object.keys(C.PERSONAS)) assert.ok(C.system(c, k).includes(C.PERSONAS[k].name));
});
