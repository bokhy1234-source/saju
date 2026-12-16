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

test('해석 문장: 모든 섹션이 채워지고 빈 값이 없음 (시간 모름 포함, 여러 생일)', () => {
  for (const [y, m, d, h, g] of [[1983, 5, 1, 7, 'F'], [1990, 6, 15, undefined, 'M'], [2001, 12, 25, 23, 'F'], [1965, 2, 4, 4, 'M']]) {
    const c = S.chart({ year: y, month: m, day: d, hour: h, minute: 0, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: g });
    const { sections } = R.read(c, 2026);
    assert.strictEqual(sections.length, 7);
    sections.forEach(([title, body]) => assert.ok(body.length > 30 && !/undefined|NaN|null/.test(body), `${y} ${title}: ${body}`));
  }
});
