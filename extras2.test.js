const test = require('node:test');
const assert = require('node:assert');
const S = require('./engine');
const D = require('./daily');
const V = require('./vary');
const me = S.chart({ year: 1983, month: 5, day: 1, hour: 8, minute: 0, place: { name: '김해', lon: 128.88, tz: 'Asia/Seoul' }, gender: 'F' });

test('오늘의 운세: 점수·분야 5개·시간대 12개·행운·미션, 날마다 달라짐', () => {
  const seen = new Set(), totals = new Set();
  for (let k = 0; k < 30; k++) {
    const t = D.daily(me, new Date(2026, 11, 1 + k));
    assert.ok(t.total >= 15 && t.total <= 98 && t.cats.length === 5 && t.hours.length === 12 && t.best.length === 2);
    assert.ok(t.lucky.color && t.lucky.number && t.mission.endsWith('.') && !/undefined/.test(JSON.stringify(t)));
    seen.add(t.head + t.cats.map(c => c.text).join('') + t.mission); totals.add(t.total);
  }
  assert.ok(seen.size === 30, `서로 다른 하루 ${seen.size}/30`);
  assert.ok(totals.size >= 10, `점수 종류 ${totals.size}`);
  assert.deepStrictEqual(D.daily(me, new Date(2026, 11, 16)), D.daily(me, new Date(2026, 11, 16)));
});

test('오늘의 운세: 7일 흐름, 문장 칸 30가지 이상', () => {
  const w = D.week(me, new Date(2026, 11, 16));
  assert.strictEqual(w.length, 7);
  assert.strictEqual(w[0].total, D.daily(me, new Date(2026, 11, 16)).total);
  for (const [k, parts] of Object.entries(D.slots())) assert.ok(new Set(V.all(parts)).size >= 30, `${k}: ${new Set(V.all(parts)).size}`);
});
