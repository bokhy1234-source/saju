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
  for (const [k, parts] of Object.entries(D.slots())) assert.ok(new Set(V.all(parts)).size >= 100, `${k}: ${new Set(V.all(parts)).size}`);
});

test('오늘의 이야기: 일진 이름·하루 흐름·사람·장소·한마디, 애매한 장소 없음', () => {
  const names = new Set(), mains = new Set();
  for (let k = 0; k < 60; k++) {
    const s = D.daily(me, new Date(2026, 0, 1 + k)).story;
    assert.ok(/[갑을병정무기경신임계][자축인묘진사오미신유술해]일\(/.test(s.title) && s.flow.length === 3 && s.help && s.avoid && s.place && s.saying);
    assert.ok(!/undefined|집 근처|가까운 곳/.test(JSON.stringify(s)));
    names.add(s.name); mains.add(s.main);
  }
  assert.strictEqual(names.size, 60, '60갑자가 모두 다른 이름');
  assert.ok(mains.size >= 30, `본문 ${mains.size}가지`);
});

test('친구 비교 링크: 만든 값이 그대로 읽히고, 생일 없이 점수만, 오래됐거나 이상하면 무시', () => {
  const now = new Date(2027, 0, 5, 23), t = D.daily(me, now), code = D.vsCode(t), f = D.vsParse(code, now);
  assert.match(code, /^20270105(-\d{1,3}){6}$/);
  assert.deepStrictEqual([f.ago, f.total, f.cats], [0, t.total, t.cats.map(c => c.score)]);
  assert.strictEqual(D.versus(t, f).gap, 0);
  assert.strictEqual(D.versus(t, { ...f, total: t.total - 12 }).title, '내가 12점 더 높아요');
  assert.strictEqual(D.vsParse(code, new Date(2027, 0, 12)).ago, 7);
  for (const [s, d] of [[code, new Date(2027, 0, 13)], [code, new Date(2027, 0, 4)], ['20270105-101-1-1-1-1-1', now], ['20270231-1-1-1-1-1-1', new Date(2027, 2, 4)], ['<b>', now], [null, now]]) assert.strictEqual(D.vsParse(s, d), null);
});
