const test = require('node:test'), assert = require('node:assert'), B = require('./buki.js');
test('붓기: 습관이 많을수록 단계↑, 시각·방법·그림', () => {
  const now = new Date(2027, 0, 5, 8, 0);
  const a = B.test({ wake: '07:00', mirror: 1, f: [], now }), b = B.test({ wake: '07:00', mirror: 2, f: ['salt', 'alcohol', 'cry'], now });
  assert.equal(a.level, 1); assert.equal(b.level, 4); assert.equal(b.name, '호빵');
  assert.equal(a.at, '오전 7시 30분'); assert.ok(a.done);
  assert.equal(b.at, '오전 9시 30분'); assert.equal(b.fast, '오전 9시'); assert.equal(b.left, 90);
  assert.ok(b.tips.some(t => t.text.includes('숟가락')) && b.warn && b.tips.length >= 7);
  assert.ok(new Set(b.tips.map(t => t.cat)).size >= 5);
  assert.equal(B.test({ wake: '07:00', mirror: 5, f: Object.keys(B.F), now }).level, 5);
  for (const g of ['F', 'M']) for (let l = 1; l <= 5; l++) assert.ok(/^<svg[\s\S]*<\/svg>$/.test(B.face(g, l)) && !/NaN|undefined/.test(B.face(g, l)));
});
