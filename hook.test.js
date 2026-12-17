const test = require('node:test');
const assert = require('node:assert');
const V = require('./vary');
const H = require('./hook');
const S = require('./engine');
const R = require('./reading');
const D = require('./daily');
const T = require('./tarot');

test('밀당 문장: 상승·조심 각각 100가지 이상, 결과에 실제로 붙음', () => {
  for (const [k, parts] of Object.entries(H.slots())) assert.ok(new Set(V.all(parts)).size >= 100, `${k}: ${V.all(parts).length}`);
  const opens = new Set();
  for (let d = 1; d <= 200; d++) {
    const c = S.chart({ year: 1960 + d % 40, month: 1 + d % 12, day: 1 + d % 28, hour: d % 24, minute: 0, place: { name: '서울', lon: 126.98, tz: 'Asia/Seoul' }, gender: d % 2 ? 'F' : 'M' });
    const s = R.read(c, { now: 2026, month: 12 }).summary;
    assert.ok(/class="hk hk-(상승|조심)"/.test(s));
    opens.add(s.match(/<span[^>]*>([^<]+)<\/span>/)[1]);
  }
  assert.ok(opens.size >= 20, `여는 문장 ${opens.size}가지`);
  const me = S.chart({ year: 1983, month: 5, day: 1, hour: 8, minute: 0, place: { name: '김해', lon: 128.88, tz: 'Asia/Seoul' }, gender: 'F' });
  assert.ok(D.daily(me, new Date(2026, 11, 17)).story.main.includes('class="hk'));
  assert.ok(T.read(T.draw(3), '연애', '상승', 2026).overall.includes('class="hk'));
  assert.ok(R.match(me, me).lines[0].includes('class="hk'));
});

test('용어 카드: 사주·관상·타로 각각 10개 이상', () => {
  for (const k of ['saju', 'face', 'tarot']) assert.ok(H.TERMS[k].length >= 10 && H.TERMS[k].every(([t, d]) => t && d.length > 15));
});
