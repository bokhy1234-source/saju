const test = require('node:test');
const assert = require('node:assert');
const F = require('./face');
// MediaPipe 표준 얼굴 모델(Apache-2.0)의 정면 좌표
const canon = require('./test/canonical-face.json');
const items = r => Object.fromEntries(r.items);

test('표준 얼굴: 웃는 사진 아님, 정면, 항목과 조심할 점이 있음', () => {
  const r = F.read(F.measure(canon.lm, canon.w, canon.h));
  assert.strictEqual(r.smile, false);
  assert.strictEqual(r.turned, false);
  const by = items(r);
  for (const t of ['삼정 · 운이 오는 시기', '코 · 재물', '조심할 점']) assert.ok(by[t], t);
  assert.match(r.summary, /<\/b> 얼굴입니다\. .*<b>/);
  assert.ok(!/undefined/.test(JSON.stringify(r)));
});

test('콧볼을 넓히면 복코, 좁히면 날렵한 코, 15도 기울여도 같은 결과', () => {
  const wide = canon.lm.map(p => ({ ...p })), narrow = canon.lm.map(p => ({ ...p }));
  for (const [i, s] of [[129, -1], [358, 1]]) { wide[i].x += s * 0.03; narrow[i].x -= s * 0.03; }
  const r1 = F.read(F.measure(wide, canon.w, canon.h));
  assert.match(items(r1)['코 · 재물'], /복코/);
  assert.match(items(F.read(F.measure(narrow, canon.w, canon.h)))['코 · 재물'], /날렵/);
  const a = 15 * Math.PI / 180, rot = wide.map(p => { const x = p.x * canon.w, y = p.y * canon.h; return { x: (x * Math.cos(a) - y * Math.sin(a)) / canon.w + 1, y: (x * Math.sin(a) + y * Math.cos(a)) / canon.h }; });
  assert.deepStrictEqual(F.read(F.measure(rot, canon.w, canon.h)).items, r1.items);
});

test('삼정: 이마를 키우면 초년형, 턱을 키우면 말년형 (항상 같은 답이 아님)', () => {
  const m = F.measure(canon.lm, canon.w, canon.h);
  const base = { ...m, upper: 0.163, middle: 0.456, lower: 0.379 };
  assert.strictEqual(F.read({ ...base, upper: 0.19 }).period, 'upper');
  assert.strictEqual(F.read({ ...base, lower: 0.42 }).period, 'lower');
  assert.strictEqual(F.read({ ...base, middle: 0.51 }).period, 'middle');
  assert.strictEqual(F.read(base).period, 'even');
});

test('웃는 사진은 입·인중 항목을 빼고 읽음', () => {
  const m = { ...F.measure(canon.lm, canon.w, canon.h), open: 0.07 };
  const r = F.read(m);
  assert.ok(r.smile && !items(r)['입 · 말과 인복'] && !items(r)['인중 · 끈기']);
});

test('얼굴이 없으면 안내', () => {
  assert.throws(() => F.measure(undefined, 100, 100), /얼굴을 찾지 못했어요/);
});

test('표현: 모든 문장 칸이 30가지 이상, 실제 얼굴 수치마다 다른 문장', () => {
  const V = require('./vary');
  for (const [k, parts] of Object.entries(F.slots())) assert.ok(new Set(V.all(parts)).size >= 100, `${k}: ${new Set(V.all(parts)).size}`);
  const base = F.measure(canon.lm, canon.w, canon.h), seen = new Set();
  for (let i = 0; i < 50; i++) seen.add(F.read({ ...base, upper: 0.15 + i * 0.001, nose: 1.2 }).summary);
  assert.ok(seen.size >= 20, `요약 ${seen.size}/50`);
});
