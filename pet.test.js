const test = require('node:test'), assert = require('node:assert');
const Pet = require('./pet.js');

test('우리 애 사주: 결과 모양과 범위', () => {
  for (const [y, m, d] of [[2020, 3, 15], [2019, 11, 2], [2023, 7, 30], [2015, 1, 1]]) {
    const r = Pet.read({ y, m, d, sp: 'dog' });
    assert.ok(Pet.TYPE[r.gan] && r.text.includes('댕댕이'));
    assert.equal(r.items.length, 4);
    r.items.forEach(x => assert.ok(x.v >= 1 && x.v <= 5 && x.t));
    assert.ok(r.best >= 1 && r.best <= 12);
    assert.equal(r.match, null);
  }
});

test('같은 날은 같은 결과, 고양이는 냥이', () => {
  const a = Pet.read({ y: 2021, m: 5, d: 5, sp: 'cat', ownerGan: '甲' }), b = Pet.read({ y: 2021, m: 5, d: 5, sp: 'cat', ownerGan: '甲' });
  assert.deepEqual(a, b);
  assert.ok(a.text.includes('냥이'));
  assert.ok(a.match[0] >= 80 && a.match[1]);
});

test('궁합: 오행 관계 다섯 가지가 모두 다르게 나옴', () => {
  const names = new Set(['甲', '丙', '戊', '庚', '壬'].map(o => Pet.match(o, '甲')[1]));
  assert.equal(names.size, 5);
});
