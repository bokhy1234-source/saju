const test = require('node:test');
const assert = require('node:assert');
const F = require('./face');
// MediaPipe 표준 얼굴 모델(Apache-2.0)의 정면 좌표
const canon = require('./test/canonical-face.json');

test('표준 얼굴: 모든 항목이 평균 문장, 웃는 사진 아님', () => {
  const m = F.measure(canon.lm, canon.w, canon.h);
  const r = F.read(m);
  assert.strictEqual(r.smile, false);
  assert.strictEqual(r.items.length, 7);
  const byT = Object.fromEntries(r.items);
  assert.match(byT['코 · 재물'], /반듯하고 균형/);
  assert.match(byT['얼굴형'], /둥글고 균형/);
});

test('콧볼을 넓히면 복코, 15도 기울여도 같은 결과', () => {
  const lm = canon.lm.map(p => ({ ...p }));
  for (const [i, s] of [[129, -1], [358, 1]]) lm[i].x += s * 0.02;
  const r1 = F.read(F.measure(lm, canon.w, canon.h));
  assert.match(Object.fromEntries(r1.items)['코 · 재물'], /복코/);
  const a = 15 * Math.PI / 180, rot = lm.map(p => { const x = p.x * canon.w, y = p.y * canon.h; return { x: (x * Math.cos(a) - y * Math.sin(a)) / canon.w + 1, y: (x * Math.sin(a) + y * Math.cos(a)) / canon.h }; });
  assert.deepStrictEqual(F.read(F.measure(rot, canon.w, canon.h)).items, r1.items);
});

test('얼굴이 없으면 안내', () => {
  assert.throws(() => F.measure(undefined, 100, 100), /얼굴을 찾지 못했어요/);
});
