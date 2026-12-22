const test = require('node:test'), assert = require('node:assert');
const S = require('./engine'), P = require('./pastlife');
const ch = (year, month, day) => S.chart({ year, month, day, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'F' });
const fake = z => ({ input: {}, pillars: { year: '甲子', month: '甲子', day: '甲' + z } });

test('전생 인연: 십신 열 가지가 모두 나오고 빈 칸이 없음', () => {
  const me = ch(1990, 5, 15), seen = new Set();
  for (let d = 1; d <= 28; d++) for (const kind of ['cat', 'dog', 'etc']) {
    const x = P.read(me, ch(2020, 3, d), { kind });
    assert.ok(Object.values(x).every(Boolean), JSON.stringify(x));
    seen.add(x.god);
  }
  assert.deepStrictEqual([...seen].sort(), Object.keys(P.REL).sort());
});
test('전생 인연: 다시 볼 때마다 중심 이야기가 겹치지 않고, 바로 앞 문장이 되풀이되지 않음', () => {
  const all = Object.values(P.REL).flat();
  assert.strictEqual(all.length, 40);
  assert.strictEqual(new Set(all.flatMap(x => x[4])).size, 80);
  for (let d = 1; d <= 28; d++) {
    const me = ch(1983, 11, d), pet = ch(2021, 4, 29 - d), at = n => P.read(me, pet, { kind: 'cat', n }), N = at(0).lives;
    assert.strictEqual(new Set(Array.from({ length: N }, (_, n) => at(n).story)).size, N);
    for (let n = 1; n < 60; n++) for (const k of ['story', 'scene', 'meet', 'trial', 'part', 'again', 'trace', 'bond']) assert.notStrictEqual(at(n)[k], at(n - 1)[k], k);
  }
});
test('전생 인연: 일지 육합은 합, 충은 충 문장', () => {
  const bond = (a, b, n) => P.read(fake(a), fake(b), { n }).bond;
  for (let n = 0; n < 4; n++) {
    for (const [a, b] of ['子丑', '寅亥', '卯戌', '辰酉', '巳申', '午未']) assert.match(bond(a, b, n), /합\(合\)/);
    assert.match(bond('子', '午', n), /부딪/); assert.match(bond('子', '寅', n), /조용히/);
  }
});
