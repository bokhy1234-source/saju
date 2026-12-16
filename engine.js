// 사주 계산 엔진: 시간대·서머타임·진태양시 보정 → 팔자·오행·대운 → 과거 검증 문장 → 시주 추정
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(require('lunar-javascript'));
  else root.Saju = factory(root);
})(this, function (L) {
  const { Solar } = L;

  // shortcut: 주요 도시만 하드코딩, 해외 유입이 늘면 지오코딩 API로 교체
  const CITIES = {
    '서울': { tz: 'Asia/Seoul', lon: 126.98 }, '부산': { tz: 'Asia/Seoul', lon: 129.08 },
    '대구': { tz: 'Asia/Seoul', lon: 128.6 }, '인천': { tz: 'Asia/Seoul', lon: 126.71 },
    '광주': { tz: 'Asia/Seoul', lon: 126.85 }, '대전': { tz: 'Asia/Seoul', lon: 127.38 },
    '제주': { tz: 'Asia/Seoul', lon: 126.53 }, 'Tokyo': { tz: 'Asia/Tokyo', lon: 139.69 },
    'Beijing': { tz: 'Asia/Shanghai', lon: 116.4 }, 'Shanghai': { tz: 'Asia/Shanghai', lon: 121.47 },
    'Taipei': { tz: 'Asia/Taipei', lon: 121.56 }, 'Hong Kong': { tz: 'Asia/Hong_Kong', lon: 114.17 },
    'Singapore': { tz: 'Asia/Singapore', lon: 103.82 }, 'New York': { tz: 'America/New_York', lon: -74.01 },
    'Los Angeles': { tz: 'America/Los_Angeles', lon: -118.24 }, 'London': { tz: 'Europe/London', lon: -0.13 },
    'Paris': { tz: 'Europe/Paris', lon: 2.35 }, 'Sydney': { tz: 'Australia/Sydney', lon: 151.21 },
  };

  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  const GAN_EL = '木木火火土土金金水水', ZHI_EL = '水土木木土火火土金金土水';
  const EL_KO = { 木: '목', 火: '화', 土: '토', 金: '금', 水: '수' };
  const LIUHE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
  const clash = (a, b) => Math.abs(ZHI.indexOf(a) - ZHI.indexOf(b)) === 6;

  // 해당 시간대의 그 시점 UTC 오프셋(ms). IANA tz DB가 한국 서머타임(1948~88)·UTC+8:30(1954~61)을 포함
  function tzOffset(tz, utcMs) {
    const p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
      .formatToParts(new Date(utcMs)).forEach(x => (p[x.type] = +x.value));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - utcMs;
  }
  function localToUtc(tz, y, m, d, h, mi) {
    const naive = Date.UTC(y, m - 1, d, h, mi);
    let utc = naive - tzOffset(tz, naive);
    return naive - tzOffset(tz, utc); // 2회 반복으로 서머타임 경계 처리
  }
  // 균시차(분): 지구 공전 궤도 때문에 생기는 태양시 오차, 최대 ±16분
  function equationOfTime(utcMs) {
    const n = (utcMs - Date.UTC(new Date(utcMs).getUTCFullYear(), 0, 0)) / 864e5;
    const B = 2 * Math.PI * (n - 81) / 365;
    return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  }
  const solarOf = ms => { const d = new Date(ms); return Solar.fromYmdHms(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), 0); };

  // input: { year, month, day, hour?, minute?, city, gender: 'M'|'F' }  hour 없으면 시간 모름
  function chart(input) {
    const { year, month, day, city, gender } = input;
    const place = CITIES[city];
    if (!place) throw new Error('지원하지 않는 도시: ' + city);
    if (!(year >= 1900 && year <= 2100) || !(month >= 1 && month <= 12) || !(day >= 1 && day <= 31)) throw new Error('생년월일이 올바르지 않습니다');
    if (gender !== 'M' && gender !== 'F') throw new Error('성별을 선택하세요');
    const hourKnown = Number.isInteger(input.hour) && input.hour >= 0 && input.hour <= 23;
    const h = hourKnown ? input.hour : 12, mi = hourKnown ? (input.minute || 0) : 0;

    const utc = localToUtc(place.tz, year, month, day, h, mi);
    const solarMs = utc + (place.lon * 4 + equationOfTime(utc)) * 6e4; // 진태양시
    // 년·월주는 절기 '순간' 기준(라이브러리 절기가 베이징시라 UTC+8로), 일·시주는 출생지 진태양시 기준
    const instant = solarOf(utc + 8 * 3600e3).getLunar().getEightChar();
    const local = solarOf(solarMs).getLunar().getEightChar();
    local.setSect(1); // 23시(자시 시작)에 날이 바뀌는 학파로 고정

    const pillars = { year: instant.getYear(), month: instant.getMonth(), day: local.getDay(), hour: hourKnown ? local.getTime() : null };
    const elements = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
    Object.values(pillars).filter(Boolean).forEach(p => { elements[GAN_EL[GAN.indexOf(p[0])]]++; elements[ZHI_EL[ZHI.indexOf(p[1])]]++; });

    const daYun = instant.getYun(gender === 'M' ? 1 : 0).getDaYun().slice(1, 10)
      .map(d => ({ startYear: d.getStartYear(), startAge: d.getStartAge(), ganZhi: d.getGanZhi() }));
    const sd = new Date(solarMs);
    return {
      input, hourKnown, pillars, elements, daYun,
      dayMaster: { gan: pillars.day[0], element: GAN_EL[GAN.indexOf(pillars.day[0])] },
      solarTime: `${String(sd.getUTCHours()).padStart(2, '0')}:${String(sd.getUTCMinutes()).padStart(2, '0')}`,
    };
  }

  // 그 해(입춘 이후)의 세운 지지
  const yearZhi = y => solarOf(Date.UTC(y, 5, 1)).getLunar().getYearZhiExact();

  // 어떤 해에 이 명식이 '사건'을 예고하는지: 규칙별 [점수, 문장]
  function yearSignals(c, y) {
    const z = yearZhi(y), out = [];
    if (c.daYun.some(d => d.startYear === y)) out.push([3, '인생의 방향이 바뀌는 전환점이었습니다. 진로나 생활 방식을 새로 정하게 되는 운이에요']);
    if (clash(z, c.pillars.day[1])) out.push([3, '생활 환경이 크게 흔들리는 운이었습니다. 이사, 이직, 관계 정리 같은 변화요']);
    if (clash(z, c.pillars.month[1])) out.push([2, '집안이나 소속(가족, 학교, 직장)에 변동이 생기기 쉬운 해였습니다']);
    if (LIUHE[z] === c.pillars.day[1]) out.push([1, '새로운 인연이나 중요한 약속·계약이 들어오는 해였습니다']);
    if (c.pillars.hour && clash(z, c.pillars.hour[1])) out.push([2, '계획하던 일이나 자녀·후배 관련으로 예상 밖의 변화가 있던 해였습니다']);
    return out;
  }

  // 과거 검증 문장: 만 12세 이후~작년, 신호가 강한 해 최대 n개(최근 우선)
  function pastChecks(c, now = new Date().getFullYear(), n = 4) {
    const rows = [];
    for (let y = c.input.year + 12; y < now; y++) {
      const s = yearSignals(c, y);
      if (s.length) rows.push({ year: y, score: s.reduce((a, x) => a + x[0], 0), text: s.sort((a, b) => b[0] - a[0])[0][1] });
    }
    const picked = rows.sort((a, b) => b.score - a.score || b.year - a.year).slice(0, n);
    // 시간 모름: 최근 3년은 해마다 한 시진 후보와만 충하므로, 그 반응이 시주 후보를 가려줌
    // (다른 신호가 있는 해는 모든 후보가 똑같이 예측하니 제외)
    if (!c.hourKnown) for (let y = now - 1, k = 0; k < 3 && y > c.input.year + 12; y--) if (!yearSignals(c, y).length && ++k) picked.push({ year: y, text: '계획하던 일이나 아랫사람·자녀 관련으로 예상 밖의 변화가 있던 해였습니다' });
    return picked.sort((a, b) => a.year - b.year).map(r => ({ year: r.year, text: `${r.year}년 무렵은 ${r.text}.` }));
  }

  // 시간 모를 때: 12개 시주 후보를 과거 반응(answers: [{year, yes}])과 대조해 순위
  function rankHours(input, answers) {
    const byZhi = {};
    for (let hour = 0; hour < 24; hour++) { // 출생지 시계로 매시 정각을 돌려 12시진을 모두 얻음
      const c = chart({ ...input, hour, minute: 0 });
      byZhi[c.pillars.hour[1]] = byZhi[c.pillars.hour[1]] || c;
    }
    const ranks = Object.values(byZhi).map(c => {
      const i = ZHI.indexOf(c.pillars.hour[1]);
      const score = answers.reduce((s, a) => s + (yearSignals(c, a.year).length ? (a.yes ? 1 : -1) : 0), 0);
      return { zhi: ZHI[i], range: `태양시 ${String((i * 2 + 23) % 24).padStart(2, '0')}~${String((i * 2 + 1) % 24).padStart(2, '0')}시`, pillar: c.pillars.hour, score };
    });
    ranks.sort((a, b) => b.score - a.score);
    return { ranks, decided: ranks[0].score > ranks[1].score }; // 동점이면 아직 판단 보류
  }

  return { CITIES, EL_KO, chart, pastChecks, rankHours, tzOffset, localToUtc };
});
