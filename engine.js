// 사주 계산 엔진: 시간대·서머타임·진태양시 보정 → 팔자·오행·대운 → 과거 검증 문장 → 시주 추정
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(require('lunar-javascript'));
  else root.Saju = factory(root);
})(this, function (L) {
  const { Solar } = L;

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

  // input: { year, month, day, hour?, minute?, place: { name, lon, tz }, gender: 'M'|'F' }  hour 없으면 시간 모름
  function chart(input) {
    const { year, month, day, place, gender } = input;
    if (!place || !(Math.abs(place.lon) <= 180)) throw new Error('태어난 곳을 목록에서 골라 주세요');
    try { tzOffset(place.tz, 0); } catch (e) { throw new Error('태어난 곳의 시간대를 알 수 없어요'); }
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
    if (c.daYun.some(d => d.startYear === y)) out.push([3, '인생의 방향을 새로 틀었습니다']);
    if (clash(z, c.pillars.day[1])) out.push([3, '사는 곳, 일, 사람 중 하나가 크게 흔들렸습니다']);
    if (clash(z, c.pillars.month[1])) out.push([2, '집안이나 소속(학교·직장)에 변동이 있었습니다']);
    if (LIUHE[z] === c.pillars.day[1]) out.push([1, '중요한 인연이나 계약이 들어왔습니다']);
    if (c.pillars.hour && clash(z, c.pillars.hour[1])) out.push([2, '계획하던 일에 예상 밖의 변수가 생겼습니다']);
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
    return picked.sort((a, b) => a.year - b.year).map(r => ({ year: r.year, text: `<b>${r.year}년</b>, ${r.text}.` }));
  }

  // 그날의 일진(일주 간지): 오늘의 운세용
  const dayGZ = (y, m, d) => Solar.fromYmd(y, m, d).getLunar().getDayInGanZhi();

  return { EL_KO, chart, pastChecks, dayGZ, tzOffset, localToUtc };
});
