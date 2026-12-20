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
    const r = R.read(c, { now: 2026, month: 12, pastChecks: S.pastChecks(c, 2026, 6), status: { love: '솔로', job: '직장' } });
    assert.ok(!bad.test(r.summary) && !bad.test(r.persona), `${y} summary`);
    assert.ok(r.pastBrief.length <= 3 && r.months.length === 12 && r.topics.length === 4 && r.decades.length >= 1 && r.boost, `${y} shape`);
    [r.year, ...r.decades, ...r.months].forEach(x => assert.ok(['상승', '조심'].includes(x.tone) && !bad.test(x.text), `${y} ${x.text}`));
    r.topics.forEach(([t, b]) => assert.ok(!bad.test(b), `${y} ${t}`));
    assert.strictEqual(r.year.year, 2027); assert.strictEqual(r.year_, 2027);
    assert.deepStrictEqual([r.months[0].y, r.months[0].m, r.months[1].y, r.months[1].m], [2026, 12, 2027, 1]);
    assert.ok(Object.values(r.traits).every(v => [1, 0, -1].includes(v)));
  }
});

test('오늘의 운세: 별 1~5, 문장 채워짐 / 일진 2000-01-01 戊午', () => {
  assert.strictEqual(S.dayGZ(2000, 1, 1), '戊午');
  const c = S.chart({ year: 1983, month: 5, day: 1, hour: 8, minute: 0, place: { lon: 128.8, tz: 'Asia/Seoul' }, gender: 'F' });
  for (let d = 1; d <= 30; d++) {
    const t = R.today(c, S.dayGZ(2026, 11, d));
    assert.ok(t.stars >= 1 && t.stars <= 5 && t.head && t.lines.length === 3 && t.color);
  }
});

test('궁합: 일간 합(甲-己) + 일지 합이면 높은 점수, 일지 충이면 감점', () => {
  const fake = (day, els) => ({ pillars: { year: '甲子', month: '甲子', day, hour: null }, elements: els, input: { gender: 'F' } });
  const els = { 木: 2, 火: 1, 土: 1, 金: 1, 水: 1 };
  const hi = R.match(fake('甲子', els), fake('己丑', els)), lo = R.match(fake('甲子', els), fake('庚午', els));
  assert.ok(hi.score > lo.score, `${hi.score} > ${lo.score}`);
  assert.ok(hi.lines.some(l => l.includes('일간이 합')) && lo.lines.some(l => l.includes('부딪힙니다')));
  assert.ok(hi.score <= 98 && lo.score >= 35);
});

test('12운성·물상: 전통 표와 일치, 문장이 사람마다 갈림', () => {
  assert.deepStrictEqual(['甲卯', '乙寅', '丙寅', '癸卯', '辛亥'].map(([g, z]) => R.stage(g, z)[0]), ['제왕', '제왕', '장생', '장생', '목욕']);
  assert.strictEqual(R.scene('己', '丁', '해'), '논밭에 촛불이 비칩니다. 얼었던 땅이 녹듯 막힌 일이 풀리고 귀인이 나타나는 해입니다.');
  let seed = 7; const rnd = n => Math.floor((seed = (seed * 16807) % 2147483647) / 2147483647 * n);
  const seen = new Set();
  for (let k = 0; k < 200; k++) {
    const c = S.chart({ year: 1960 + rnd(45), month: 1 + rnd(12), day: 1 + rnd(28), hour: rnd(24), minute: 0, place: { name: '서울', lon: 126.98, tz: 'Asia/Seoul' }, gender: rnd(2) ? 'M' : 'F' });
    const r = R.read(c, { now: 2026, month: 12 });
    assert.strictEqual(r.life.length, c.daYun.length);
    seen.add(r.persona + r.decades.map(d => d.scene + d.text).join(''));
  }
  assert.ok(seen.size >= 190, `서로 다른 풀이 ${seen.size}/200`);
});

test('표현: 사주·오늘의 운세 문장 칸이 모두 30가지 이상', () => {
  const V = require('./vary');
  for (const [k, parts] of Object.entries(R.slots())) assert.ok(new Set(V.all(parts)).size >= 100, `${k}: ${new Set(V.all(parts)).size}`);
});

test('업무 궁합: 상사가 정인이면 귀인, 후배가 관성이면 감점, 근거에 십신이 나옴', () => {
  const fake = (day, els) => ({ pillars: { year: '甲子', month: '甲子', day, hour: null }, elements: els, input: { gender: 'F', year: 1990, month: 1, day: 1 } });
  const els = { 木: 2, 火: 1, 土: 1, 金: 1, 水: 1 };
  const boss = R.work(fake('甲寅', els), fake('癸巳', els), '상사'); // 癸 → 甲에게 정인
  const junior = R.work(fake('甲寅', els), fake('辛巳', els), '후배'); // 辛 → 甲에게 정관
  assert.strictEqual(boss.tenGod, '정인'); assert.strictEqual(junior.tenGod, '정관');
  assert.ok(boss.score > junior.score, `${boss.score} > ${junior.score}`);
  assert.ok(boss.main.includes('귀인') && boss.how && boss.style);
  assert.ok(boss.why.some(w => w.includes('정인') && w.includes('상사')));
  for (const role of R.ROLES) for (const g of '甲乙丙丁戊己庚辛壬癸') {
    const x = R.work(fake('甲寅', els), fake(g + '子', els), role);
    assert.ok(x.score >= 30 && x.score <= 97 && x.verdict && x.main);
  }
});

test('근거: 판정과 같은 결론을 말하고, 풀이·궁합마다 붙음', () => {
  const c = S.chart({ year: 1990, month: 5, day: 15, hour: 10, minute: 0, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'F' });
  const r = R.read(c, { now: 2026, month: 12 }), a = R.analyze(c);
  assert.strictEqual(r.year.year, 2027);
  assert.ok(r.year.why.startsWith('丁未:') && r.year.why.endsWith(r.year.tone));
  assert.strictEqual(r.year.months.length, 12);
  r.year.months.forEach(m => assert.ok(m.why.endsWith(m.tone) && m.text));
  r.months.forEach(m => assert.ok(m.why.endsWith(m.tone)));
  assert.match(r.base, /^일간 庚.*용신/);
  assert.strictEqual(R.why(a, '丁未'), r.year.why);
  const x = R.match(c, c);
  assert.ok(x.why.length === 4 && x.codes.includes('same'));
});

test('다국어: 5개 언어 모두 같은 칸을 다 채움', () => {
  const W = require('./world');
  const keys = Object.keys(W.L.en.ui);
  for (const [lang, T] of Object.entries(W.L)) {
    for (const k of keys) assert.ok(T.ui[k], `${lang}.ui.${k}`);
    for (const c of W.CODES) assert.ok(T.LINE[c], `${lang}.LINE.${c}`);
    for (const g of '甲乙丙丁戊己庚辛壬癸') assert.ok(T.DM[g][0] && T.DM[g][1] && T.LOVE[g] && T.POS[g][0] && T.POS[g][1], `${lang} ${g}`);
    assert.ok(T.V.length === 4 && T.KV.length === 4 && Object.keys(T.EL).length === 5, lang);
  }
  assert.deepStrictEqual([90, 75, 60, 40].map(W.band), [0, 1, 2, 3]);
  assert.strictEqual(W.pickLang(null, 'ja-JP'), 'ja'); assert.strictEqual(W.pickLang('xx', 'fr'), 'en'); assert.strictEqual(W.pickLang('hi'), 'hi');
});

test('궁합 타로 카드: 결과마다 30장 중 실제 있는 한 장', () => {
  const fs = require('fs'), seen = new Set();
  const mk = (y, m, d) => S.chart({ year: y, month: m, day: d, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'F' });
  const me = mk(1990, 5, 15);
  for (let i = 0; i < 400; i++) {
    const p = mk(1960 + (i % 45), 1 + (i % 12), 1 + (i % 28));
    const l = R.card('love', R.match(me, p)), w = R.card('work', R.work(me, p, R.ROLES[i % 3]));
    for (const c of [l, w]) { assert.ok(fs.existsSync(`${__dirname}/img/cards/${c.id}.jpg`), c.id); assert.ok(c.name && c.mean && c.no >= 1 && c.no <= 15); seen.add(c.id); }
  }
  assert.ok(seen.size >= 20, `다양성 ${seen.size}`);
  assert.equal(R.card('love', { score: 92, codes: ['ganhe'] }).id, 'L15');
  assert.equal(R.card('love', { score: 80, codes: ['ganhe', 'clash'] }).id, 'L05');
  assert.equal(R.card('love', { score: 50, codes: [] }).id, 'L14');
  assert.equal(R.card('work', { group: 4, ri: 0 }).name, '등불을 건네는 스승');
  assert.deepEqual([95, 80, 79, 68, 67, 56, 55, 35].map(score => R.card('family', { score }).id), ['F01', 'F01', 'F02', 'F02', 'F03', 'F03', 'F04', 'F04']);
  for (let i = 1; i <= 4; i++) assert.ok(fs.existsSync(`${__dirname}/img/cards/F0${i}.jpg`));
});

test('설날 가족 궁합: 점수·쌍·조언, 조사 괄호 없음', () => {
  const c = (y, m, d) => S.chart({ year: y, month: m, day: d, place: { lon: 126.98, tz: 'Asia/Seoul' }, gender: 'M' });
  for (let k = 0; k < 60; k++) {
    const n = 2 + (k % 5), people = Array.from({ length: n }, (_, i) => ({ who: ['나', '엄마', '아빠', '형제·자매', '할머니', '둘째 형제·자매'][i], chart: c(1940 + ((k * 7 + i * 13) % 70), 1 + ((k + i * 5) % 12), 1 + ((k * 3 + i * 11) % 28)) }));
    const f = R.family(people);
    assert.ok(f.score >= 35 && f.score <= 95);
    assert.equal(f.pairs.length, n * (n - 1) / 2);
    assert.ok(f.tips.length && f.gift.text && f.why.length && f.verdict);
    assert.ok(!/\((과|를|는|가)\)|쇠으로|물으로|불으로/.test(f.tips.join('') + f.gift.text));
  }
});
