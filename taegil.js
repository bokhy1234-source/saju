// 택일: 전통 통서(通書) 宜忌 + 띠 충·합 + 손없는날, 그리고 근거 있는 현실 요인(비용·하객·날씨)을 따로 점수화
(function (root, f) { const m = f(root.Solar || (typeof require === 'function' && require('./vendor/lunar.js').Solar)); if (typeof module === 'object' && module.exports) module.exports = m; else root.Taegil = m; })(this, function (Solar) {
  const ZHI = '子丑寅卯辰巳午未申酉戌亥', TTI = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  const i = z => ZHI.indexOf(z);
  const clash = (a, b) => Math.abs(i(a) - i(b)) === 6;
  const liuhe = (a, b) => (i(a) + i(b)) % 12 === 1; // 子丑·寅亥·卯戌·辰酉·巳申·午未
  const sanhe = (a, b) => a !== b && i(a) % 4 === i(b) % 4; // 申子辰·亥卯未·寅午戌·巳酉丑
  const KIND = { move: { yi: ['移徙', '入宅'], name: '이사' }, wedding: { yi: ['嫁娶'], name: '결혼' } };
  const RAINY = [[6, 25], [7, 26]]; // 중부 장마 평년 시작·끝(기상청 1991~2020 평년)
  const SPECIAL = ['2-14', '12-24', '12-25', '1-1', '11-11'];

  const ymd = d => `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
  const person = (y, m, d) => { const l = Solar.fromYmd(y, m, d).getLunar(); return { tti: l.getYearZhiByLiChun(), day: l.getDayZhi() }; };

  function day(kind, date, people) {
    const [y, m, d] = date.split('-').map(Number), l = Solar.fromYmd(y, m, d).getLunar(), K = KIND[kind];
    const yi = l.getDayYi(), ji = l.getDayJi(), z = l.getDayZhi(), wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    if (ji.some(x => K.yi.includes(x) || x === '诸事不宜')) return null;
    const clashed = people.filter(p => clash(z, p.tti));
    if (clashed.length) return null;
    const trad = [], real = [], warn = [];
    let t = 0, r = 0;
    if (yi.some(x => K.yi.includes(x))) { t += 3; trad.push(`전통 책력(通書)에 '${K.name}에 좋은 날'로 적힌 날`); }
    const lunarDay = l.getDay(), sonless = lunarDay % 10 === 9 || lunarDay % 10 === 0;
    if (kind === 'move' && sonless) { t += 2; trad.push('손 없는 날 (음력 끝자리 9·0)'); }
    const good = people.filter(p => liuhe(z, p.tti) || sanhe(z, p.tti));
    if (good.length) { t += good.length; trad.push(`그날 기운이 ${good.map(p => TTI[i(p.tti)] + '띠').join('·')}와 잘 맞는 날 (합)`); }
    if (people.some(p => clash(z, p.day))) { t -= 1; warn.push('본인 일주와 부딪히는 날이라 전통적으로는 한 단계 아래'); }
    if (l.getMonth() < 0 && kind === 'wedding') { t -= 1; warn.push('윤달: 전통적으로 혼례는 피하는 달'); }
    const weekend = wd === 0 || wd === 6;
    if (kind === 'move') {
      if (sonless) { r -= 2; warn.push('손 없는 날은 이사 견적이 보통 10~30% 비싸요'); }
      if (!weekend) { r += 2; real.push('평일이라 이사 비용이 가장 낮은 편'); } else r -= 1;
      if (d >= 25 || d <= 2) { r -= 1; warn.push('월말·월초는 계약 만기가 몰려 예약이 어려워요'); }
      if ([2, 3, 4, 9, 10, 11].includes(m)) warn.push('이사 성수기(2~4월·9~11월)라 미리 예약하세요');
    } else {
      if (weekend) { r += 2; real.push('주말이라 하객이 많이 올 수 있어요'); } else warn.push('평일은 하객이 줄어요 (대신 식장 비용은 내려가요)');
      if (SPECIAL.includes(`${m}-${d}`) || m === d) { r -= 2; warn.push('기념일·숫자 맞춘 날은 결혼 후 이혼율이 더 높게 나왔어요 (날짜 탓이 아니라 이런 날을 고르는 이유 탓)'); }
      const md = m * 100 + d;
      if (md >= RAINY[0][0] * 100 + RAINY[0][1] && md <= RAINY[1][0] * 100 + RAINY[1][1]) { r -= 1; warn.push('장마철 평균 기간이라 야외 촬영·이동이 불리'); }
      if ([4, 5, 10].includes(m)) real.push('비 적고 선선한 달이라 하객 이동이 편해요');
    }
    return { date, wd: '일월화수목금토'[wd], lunar: `${l.getMonth() < 0 ? '윤' : ''}${Math.abs(l.getMonth())}월 ${lunarDay}일`, trad, real, warn, t, r, score: t + r };
  }

  // from: 'YYYY-MM-DD', days: 기간, people: [{tti, day}] (person()으로 만듦)
  function find(kind, from, days, people) {
    const out = [], [y, m, d] = from.split('-').map(Number);
    for (let k = 0; k < days; k++) { const x = day(kind, ymd(new Date(Date.UTC(y, m - 1, d + k))), people); if (x && x.t >= 3) out.push(x); }
    return out.sort((a, b) => b.score - a.score || a.date.localeCompare(b.date));
  }

  const SOURCES = [
    ['Kabátek & Ribar (2018), Journal of Population Economics', '네덜란드 혼인·이혼 기록: 밸런타인데이·숫자 맞춘 날(1/2/03 같은) 결혼은 일반 날보다 이혼 위험이 최대 36% 높음. 날짜가 원인이 아니라 그런 날을 고른 부부의 특성 차이.', 'https://doi.org/10.1007/s00148-017-0684-6'],
    ['Francis-Tan & Mialon (2015), Economic Inquiry', '미국 3천여 명 조사: 결혼식 비용이 클수록 결혼 기간이 짧고, 하객이 많을수록(100명+) 이혼 위험이 낮음. 상관관계이며 인과는 아님.', 'https://papers.ssrn.com/abstract=2501480'],
    ['Fortin, Hill & Huang (2014), Economic Inquiry', '밴쿠버 주택 11.7만 건: 번지 끝자리 4는 2.2% 싸고 8은 2.5% 비싸게 팔림. 길흉 믿음이 실제 가격을 움직인다는 근거.', 'https://econpapers.repec.org/RePEc:bla:ecinqu:v:52:y:2014:i:3:p:974-993'],
    ['Hira 외 (1998), BMJ', '교토대병원: 퇴원이 대안(大安)에 몰리고 불멸(仏滅)에 가장 적음. 길일 믿음이 사람들의 날짜 선택을 실제로 바꿈.', 'https://doi.org/10.1136/bmj.317.7174.1680'],
    ['이사업계 견적 자료 (아정당·숨고 등)', '손 없는 날 이사 견적은 보통 10~30% 높고, 평일 < 주말 < 월말 < 손 없는 날 순으로 비쌈. 공공 통계가 아닌 업계 자료.', 'https://soomgo.com/blog/moving/이사날/'],
    ['기상청 기후평년값 (1991~2020)', '중부지방 장마 평년 기간 6월 하순~7월 하순.', 'https://data.kma.go.kr/normals/info1.do'],
  ];

  return { find, day, person, SOURCES, TTI, ZHI };
});
