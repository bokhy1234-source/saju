const test = require('node:test');
const assert = require('node:assert');
const B = require('./bigfive');
const T = require('./tarot');

test('성격검사: 역문항 반영 점수와 입력 검증', () => {
  // E 정문항 그렇다 + E 역문항 아니다 → 사교성 높음
  const ans = B.ITEMS.map(([t, , rev]) => (t === 'E' ? (rev ? 1 : 10) : t === 'N' ? (rev ? 8 : 3) : 5));
  assert.deepStrictEqual(B.score(ans), { E: 1, A: 0, C: 0, N: -1, O: 0 });
  assert.strictEqual(B.percent(ans).E, 100);
  assert.strictEqual(B.ITEMS.length, 20);
  for (const t of 'EACNO') assert.strictEqual(B.ITEMS.filter(i => i[0] === t).length, 4);
  assert.throws(() => B.score([1, 1]));
  assert.throws(() => B.score(B.ITEMS.map(() => 0)));
});

test('성격검사 ↔ 사주 비교: 일치/노력/눌림 구분', () => {
  const r = B.compare({ E: 1, A: -1, C: 1, N: 0, O: -1 }, { E: 1, A: 1, C: -1, N: 1, O: 0 });
  const by = Object.fromEntries(r.map(x => [x.trait, x]));
  assert.ok(by.E.match);
  assert.ok(!by.A.match && by.A.text.includes('노력'));
  assert.ok(!by.C.match && by.C.text.includes('눌러'));
  assert.ok(by.N.match && by.O.match);
});

test('타로: 서로 다른 3장, 사주 흐름과 교차 해석', () => {
  let seed = 1; const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 50; k++) {
    const picks = T.draw(3, rand);
    assert.strictEqual(new Set(picks.map(p => p.i)).size, 3);
    const r = T.read(picks, '연애', '상승', 2027);
    assert.strictEqual(r.lines.length, 3);
    assert.ok(r.overall && r.combo.includes('2027') && !/undefined/.test(r.combo + JSON.stringify(r.lines)));
  }
  assert.strictEqual(T.CARDS.length, 78);
  assert.ok(T.CARDS.every(c => c.length === 11 && /^[mwcsp]\d\d$/.test(c[2])));
});

test('표현: 타로 배열 문장 칸이 모두 30가지 이상', () => {
  const V = require('./vary');
  for (const [k, parts] of Object.entries(T.slots())) assert.ok(new Set(V.all(parts)).size >= 100, `${k}: ${new Set(V.all(parts)).size}`);
});
