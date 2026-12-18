const test = require('node:test'), assert = require('node:assert');
const B = require('./bubble');

test('비누방울: 조용하면 0, 크게 불면 세기가 나옴, 잡음에 적응', () => {
  const d = B.detector();
  for (let i = 0; i < 100; i++) assert.strictEqual(d(0.01), 0);
  const soft = d(0.08), hard = d(0.3);
  assert.ok(soft > 0 && hard > soft && hard <= 1);
  // 시끄러운 방(잡음 0.05)에 익숙해지면 같은 0.08은 더는 '부는 중'이 아님
  const n = B.detector();
  assert.ok(n(0.08) > 0);
  for (let i = 0; i < 3000; i++) n(0.05);
  assert.strictEqual(n(0.08), 0);
});

test('비누방울: 녹음 앞 무음 자르기', () => {
  assert.strictEqual(B.trimStart(new Float32Array([0, 0.01, -0.2, 0.5])), 2);
  assert.strictEqual(B.trimStart(new Float32Array([0, 0])), 0);
});
