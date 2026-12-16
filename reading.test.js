const test = require('node:test');
const assert = require('node:assert');
const S = require('./engine');
const R = require('./reading');

test('십신: 甲 일간 기준', () => {
  const t = ch => R.tenGod('甲', ch);
  assert.deepStrictEqual(['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'].map(t),
    ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인']);
  assert.strictEqual(R.tenGod('甲', '子'), '정인'); // 子 본기 癸
  assert.strictEqual(R.tenGod('己', '丑'), '비견');
});

test('세운 간지: 2024 甲辰, 2026 丙午, 2027 丁未', () => {
  assert.deepStrictEqual([2024, 2026, 2027].map(R.yearGZ), ['甲辰', '丙午', '丁未']);
});

test('조사: 받침 유무', () => {
  assert.strictEqual(R.josa('정재', '이가'), '정재가');
  assert.strictEqual(R.josa('편인', '이가'), '편인이');
});

test('己丑 일주, 월령 辰土 + 火 인성 → 신강, 용신은 부족한 식상(金)', () => {
  const c = S.chart({ year: 1983, month: 5, day: 1, hour: 7, minute: 0, place: { lon: 128.813, tz: 'Asia/Seoul' }, gender: 'F' });
  assert.deepStrictEqual(c.pillars, { year: '癸亥', month: '丙辰', day: '己丑', hour: '丁卯' });
  const a = R.analyze(c);
  assert.strictEqual(a.strong, true);
  assert.strictEqual(a.yong, '金');
});

test('월주: 2024년 1월 乙丑, 2월 丙寅, 12월 丙子', () => {
  assert.deepStrictEqual([[2024, 1], [2024, 2], [2024, 12]].map(([y, m]) => R.monthGZ(y, m)), ['乙丑', '丙寅', '丙子']);
});

test('해석: 과거·미래·월별·주제가 채워지고 빈 값이 없음 (시간 모름 포함, 여러 생일)', () => {
  const bad = /undefined|NaN|null/;
  for (const [y, m, d, h, g] of [[1983, 5, 1, 7, 'F'], [1990, 6, 15, undefined, 'M'], [2001, 12, 25, 23, 'F'], [1965, 2, 4, 4, 'M']]) {
    const c = S.chart({ year: y, month: m, day: d, hour: h, minute: 0, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: g });
    const r = R.read(c, 2026, 12);
    assert.ok(!bad.test(r.summary) && !bad.test(r.persona), `${y} summary`);
    assert.ok(r.past.length >= 1 && r.future.length >= 3 && r.months.length === 12 && r.topics.length === 5, `${y} shape`);
    [...r.past, ...r.future, ...r.months].forEach(x => assert.ok(['좋음', '보통', '주의'].includes(x.tone) && !bad.test(x.text + x.label), `${y} ${x.label}`));
    r.topics.forEach(([t, b]) => assert.ok(!bad.test(b), `${y} ${t}`));
    assert.strictEqual(r.months[0].label, '2026년 12월');
    assert.ok(Object.values(r.traits).every(v => [1, 0, -1].includes(v)));
  }
});
