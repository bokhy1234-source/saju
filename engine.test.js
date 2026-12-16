const test = require('node:test');
const assert = require('node:assert');
const S = require('./engine');

const H = 3600e3;
test('한국 서머타임(1988)과 UTC+8:30 시기(1960)를 반영', () => {
  assert.strictEqual(S.tzOffset('Asia/Seoul', Date.UTC(1988, 6, 1)), 10 * H);
  assert.strictEqual(S.tzOffset('Asia/Seoul', Date.UTC(1960, 0, 1)), 8.5 * H);
  assert.strictEqual(S.tzOffset('Asia/Seoul', Date.UTC(2020, 0, 1)), 9 * H);
  assert.strictEqual(S.localToUtc('Asia/Seoul', 1988, 7, 1, 12, 0), Date.UTC(1988, 6, 1, 2, 0));
});

test('알려진 명식: 2000-01-01 정오(베이징) = 己卯 丙子 戊午 戊午', () => {
  const c = S.chart({ year: 2000, month: 1, day: 1, hour: 12, minute: 0, place: { lon: 116.4, tz: 'Asia/Shanghai' }, gender: 'M' });
  assert.deepStrictEqual([c.pillars.year, c.pillars.month, c.pillars.day], ['己卯', '丙子', '戊午']);
});

test('입춘 경계: 2024-02-04 입춘 16:27(베이징) = 17:27 서울', () => {
  const at = (hour) => S.chart({ year: 2024, month: 2, day: 4, hour, minute: 0, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'F' }).pillars.year;
  assert.strictEqual(at(17), '癸卯');
  assert.strictEqual(at(18), '甲辰');
});

test('진태양시 보정: 서울 13:20 출생은 午시 (보정 안 하면 未시로 틀림)', () => {
  const c = S.chart({ year: 1990, month: 6, day: 15, hour: 13, minute: 20, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'M' });
  assert.strictEqual(c.pillars.hour[1], '午');
  assert.match(c.solarTime, /^12:/);
});

test('시간 모름: 시주 비우고 과거 검증·시주 추정 동작', () => {
  const input = { year: 1992, month: 3, day: 8, place: { lon: 129.08, tz: 'Asia/Seoul' }, gender: 'F' };
  const c = S.chart(input);
  assert.strictEqual(c.pillars.hour, null);
  const checks = S.pastChecks(c, 2026);
  assert.ok(checks.length > 0 && checks.length <= 7);
  checks.forEach(x => assert.ok(x.year >= 2004 && x.year < 2026));
  const r = S.rankHours(input, checks.map(x => ({ year: x.year, yes: true })));
  assert.strictEqual(r.ranks.length, 12);
});

test('잘못된 입력은 거부', () => {
  assert.throws(() => S.chart({ year: 1990, month: 13, day: 1, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'M' }));
  assert.throws(() => S.chart({ year: 1990, month: 1, day: 1, place: { lon: 999, tz: 'Asia/Seoul' }, gender: 'M' }));
});

test('시간 모름: 최근 해 반응으로 시주 후보가 하나로 좁혀짐', () => {
  const input = { year: 1992, month: 3, day: 8, place: { lon: 129.08, tz: 'Asia/Seoul' }, gender: 'F' };
  const checks = S.pastChecks(S.chart(input), 2026);
  assert.ok(checks.some(x => x.year === 2025));
  const r = S.rankHours(input, [{ year: 2025, yes: true }]); // 2025 乙巳년 → 亥시와 충
  assert.ok(r.decided);
  assert.strictEqual(r.ranks[0].zhi, '亥');
});

test('시주 역추적 시뮬레이션: 실제 시간대로 답하면 실제 시주가 1위(동점 포함)', () => {
  const base = { year: 1990, month: 6, day: 15, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'M' };
  for (const hour of [1, 7, 13, 19]) {
    const truth = S.chart({ ...base, hour });
    const asked = S.pastChecks(S.chart(base), 2026);
    // 진짜 명식에 신호가 있는 해만 "맞아요"
    const truthYears = new Set(S.pastChecks(truth, 2026, 99).map(x => x.year));
    const r = S.rankHours(base, asked.map(x => ({ year: x.year, yes: truthYears.has(x.year) })));
    const top = r.ranks.filter(x => x.score === r.ranks[0].score).map(x => x.zhi);
    assert.ok(top.includes(truth.pillars.hour[1]), `${hour}시: ${truth.pillars.hour} not in ${top}`);
  }
});

test('시간대가 잘못된 출생지는 거부', () => {
  assert.throws(() => S.chart({ year: 1990, month: 1, day: 1, place: { lon: 0, tz: 'Mars/Base' }, gender: 'M' }));
});
