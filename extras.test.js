const test = require('node:test');
const assert = require('node:assert');
const B = require('./bigfive');
const T = require('./tarot');

test('성격검사: 150문항에서 매번 다른 40문항, 요인·세부성향 고르게', () => {
  assert.strictEqual(B.POOL.length, 150);
  assert.strictEqual(new Set(B.POOL.map(x => x[3])).size, 150);
  const seen = new Set();
  for (let k = 0; k < 50; k++) {
    const it = B.draw();
    assert.strictEqual(it.length, 40);
    assert.strictEqual(new Set(it).size, 40);
    for (const d of 'EACNO') {
      const mine = it.filter(x => x[0] === d);
      assert.strictEqual(mine.length, 8);
      for (let f = 1; f <= 6; f++) assert.ok(mine.some(x => x[1] === f), d + f);
      if (d !== 'A') assert.ok(mine.some(x => x[2] < 0) && mine.some(x => x[2] > 0), d); // 친화성 원문항은 역문항이 많아 예외
    }
    seen.add(it.map(x => x[3]).sort().join());
  }
  assert.ok(seen.size > 45);
});

test('성격검사: 역문항 반영 점수, 16유형, 입력 검증', () => {
  const it = B.draw();
  // E는 외향 쪽 끝, N은 안정 쪽, 나머지는 보통
  const ans = it.map(([d, , k]) => (d === 'E' ? (k > 0 ? 5 : 1) : d === 'N' ? (k > 0 ? 2 : 4) : 3));
  assert.deepStrictEqual(B.score(it, ans), { E: 1, A: 0, C: 0, N: -1, O: 0 });
  assert.strictEqual(B.percent(it, ans).E, 100);
  assert.strictEqual(B.percent(it, ans).N, 25);
  assert.strictEqual(B.type({ E: 70, O: 30, A: 80, C: 20, N: 50 }), 'ESFP');
  assert.strictEqual(Object.keys(B.TYPES).length, 16);
  const f = B.facets(it, ans);
  assert.strictEqual(f.length, 30);
  assert.ok(Math.abs(f[0].pct - 50) >= Math.abs(f[29].pct - 50));
  assert.throws(() => B.score(it, [1, 1]));
  assert.throws(() => B.score(it, it.map(() => 6)));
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
