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
});

test('사진 비교: 거리와 무관, 넓어진 % → 단계, 옆얼굴 거름', () => {
  const lm = (k, nose = 0.5) => { const P = Array.from({ length: 478 }, () => ({ x: 0.5, y: 0.5 }));
    Object.assign(P[33], { x: 0.4 }); Object.assign(P[263], { x: 0.6 }); Object.assign(P[1], { x: nose });
    Object.assign(P[234], { x: 0.5 - 0.2 * k }); Object.assign(P[454], { x: 0.5 + 0.2 * k }); Object.assign(P[172], { x: 0.5 - 0.15 * k }); Object.assign(P[397], { x: 0.5 + 0.15 * k }); return P; };
  const a = B.puff(lm(1), 1000, 1000), far = B.puff(lm(1), 500, 500);
  assert.ok(Math.abs(a.r - far.r) < 1e-9 && !a.turned);
  assert.equal(B.compare(a.r, B.puff(lm(1.05), 1000, 1000).r).level, 4);
  assert.equal(B.compare(a.r, B.puff(lm(0.98), 1000, 1000).r).level, 1);
  assert.equal(B.compare(a.r, a.r * 1.2).level, 5);
  assert.ok(B.puff(lm(1, 0.62), 1000, 1000).turned);
});
