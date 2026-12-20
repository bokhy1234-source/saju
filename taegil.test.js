const test = require('node:test'), assert = require('node:assert');
const T = require('./taegil.js');

test('이사: 통서 忌 날·띠 충 날은 빠지고, 손없는날은 전통+/비용- 둘 다 표시', () => {
  const me = T.person(1990, 5, 15); // 말띠(午)
  assert.equal(me.tti, '午');
  const list = T.find('move', '2027-03-01', 60, [me]);
  assert.ok(list.length > 3);
  for (const x of list) {
    const [y, m, d] = x.date.split('-').map(Number);
    assert.ok(!x.trad.length || x.t >= 3);
    assert.notEqual(T.day('move', x.date, [me]), null);
    assert.ok(x.date >= '2027-03-01' && x.date < '2027-04-30', x.date);
  }
  assert.equal(T.day('move', '2027-03-07', [me]), null); // 诸事不宜
  const son = list.find(x => x.trad.some(s => s.includes('손 없는')));
  if (son) assert.ok(son.warn.some(s => s.includes('10~30%')));
  for (let k = 1; k <= 28; k++) { // 자(子)일은 말띠와 충 → 항상 제외
    const date = `2027-03-${String(k).padStart(2, '0')}`;
    const x = T.day('move', date, [me]);
    if (x === null) continue;
    assert.ok(!/子/.test(require('./vendor/lunar.js').Solar.fromYmd(2027, 3, k).getLunar().getDayZhi()));
  }
});

test('결혼: 숫자 맞춘 날 경고, 둘 다의 띠 확인, 정렬', () => {
  const a = T.person(1993, 2, 10), b = T.person(1995, 8, 3);
  const list = T.find('wedding', '2027-01-01', 365, [a, b]);
  assert.ok(list.length > 10);
  for (let k = 1; k < list.length; k++) assert.ok(list[k - 1].score >= list[k].score);
  const s = list.find(x => { const [, m, d] = x.date.split('-').map(Number); return m === d; });
  if (s) assert.ok(s.warn.some(w => w.includes('이혼율')));
  assert.ok(T.SOURCES.length >= 5);
});

test('타로: 78장 모두 심층 풀이 + 주제 문장(전반 포함)이 붙음', () => {
  const Tarot = require('./tarot.js'), X = require('./tarot-text.js');
  assert.equal(Object.keys(X).length, 78);
  for (const topic of ['전반적인 운', '연애', '일과 돈']) for (let i = 0; i < 78; i++) {
    const t = Tarot.read([{ i, reversed: i % 2 === 1 }, { i: (i + 1) % 78, reversed: false }, { i: (i + 2) % 78, reversed: true }], topic, '상승', 2027);
    const id = Tarot.CARDS[i][2], deep = i % 2 ? X[id].rev : X[id].up;
    assert.ok(t.lines[0].text.includes(deep), id);
    assert.ok(/<br><b>.+<\/b>$/.test(t.lines[0].text), id + topic);
    assert.ok(!/undefined|null/.test(t.lines.map(l => l.text).join() + t.overall), id);
  }
});
