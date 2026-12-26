const test = require('node:test'), assert = require('node:assert');
const Pet = require('./pet.js');

test('반려동물 사주: 결과 모양과 범위', () => {
  for (const [y, m, d] of [[2020, 3, 15], [2019, 11, 2], [2023, 7, 30], [2015, 1, 1]]) {
    const r = Pet.read({ y, m, d, sp: 'dog' });
    assert.ok(Pet.TYPE[r.gan] && !r.text.includes('{n}'));
    assert.equal(r.items.length, 4);
    r.items.forEach(x => assert.ok(x.v >= 1 && x.v <= 5 && x.t));
    assert.ok(r.best >= 1 && r.best <= 12);
    assert.equal(r.match, null); assert.equal(r.photo, null);
  }
});

test('같은 입력은 같은 결과, 궁합·사진 칸이 붙음', () => {
  const o = { y: 2021, m: 5, d: 5, sp: 'cat', ownerGan: '甲', color: 'orange' };
  const a = Pet.read(o), b = Pet.read(o);
  assert.deepEqual(a, b);
  assert.ok(a.match[0] >= 80 && a.match[1] && a.photo.name.includes('주황'));
});

test('문장은 칸마다 100가지 이상', () => {
  Object.entries(Pet.COUNT).forEach(([k, n]) => assert.ok(n >= 100, `${k}: ${n}`));
  const seen = new Set();
  for (let d = 1; d <= 28; d++) for (const m of [1, 4, 7, 10]) seen.add(Pet.read({ y: 2020, m, d, sp: 'dog' }).text);
  assert.ok(seen.size > 60, `실제로 나온 성격 문장 ${seen.size}가지`);
});

test('털색 판정', () => {
  const fill = (c, n = 100) => Array(n).fill(c);
  assert.equal(Pet.fur(fill([245, 245, 240])), 'white');
  assert.equal(Pet.fur(fill([20, 20, 22])), 'black');
  assert.equal(Pet.fur(fill([230, 140, 50])), 'orange');
  assert.equal(Pet.fur(fill([110, 70, 40])), 'brown');
  assert.equal(Pet.fur([...fill([245, 245, 240], 50), ...fill([20, 20, 22], 50)]), 'mix');
  assert.equal(Pet.fur(fill([40, 160, 60])), null); // 초록 배경뿐이면 판정 안 함
});

test('고양이에겐 산책·터그 문장이 안 나옴', () => {
  for (let d = 1; d <= 28; d++) for (const m of [2, 6, 10]) for (const c of [null, 'white']) {
    const all = JSON.stringify(Pet.read({ y: 2019, m, d, sp: 'cat', ownerGan: '庚', color: c }));
    assert.ok(!/산책|터그|\|\||\{n\}/.test(all), all);
  }
});

test('그늘진 흰 털 + 회색 털 사진은 얼룩', () => {
  assert.equal(Pet.fur([...Array(60).fill([205, 205, 210]), ...Array(40).fill([80, 80, 86])]), 'mix');
});
