// 아침 붓기 테스트: 거울 체감 + 어젯밤 습관 → 붓기 단계(1~5), 빠지는 시각 추정, 상태별 방법, 귀여운 얼굴 그림(SVG)
// 근거: 누워 있는 동안 얼굴로 몰린 체액이 일어나 움직이면 몇 시간에 걸쳐 빠짐. 짠 음식·술·수면 부족은 수분을 더 붙잡음.
// shortcut: 시간은 일반 원리로 만든 재미용 추정(측정 아님). 실제 데이터가 생기면 HOURS를 보정
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(); else root.Buki = f(); })(typeof self !== 'undefined' ? self : this, function () {
  const NAMES = ['갓 깐 계란', '말랑 모찌', '찐빵', '호빵', '보름달'];
  const HOURS = [0.5, 1, 1.5, 2.5, 3.5]; // 단계별 빠지는 데 걸리는 시간(일어난 뒤)
  const MIRROR = ['평소랑 똑같아요', '살짝 부었네?', '눈두덩이가 두툼', '얼굴이 동그래짐', '내가 누구지?'];
  const F = { // 어젯밤·오늘 아침 체크 (점수, 문구)
    salt: [2, '어젯밤 짠 음식·라면·야식'], alcohol: [2, '술 마심'], short: [1, '5시간 이하로 잠'], long: [1, '10시간 넘게 잠'],
    cry: [1, '자기 전에 울었음'], period: [1, '생리 전이거나 생리 중'], prone: [1, '엎드려서 잠'], dry: [1, '어제 물을 거의 안 마심'],
  };
  const TIPS = {
    base: ['찬물 세안이나 차가운 수건으로 5분 냉찜질', '물 한두 잔 마시기', '10분만 걷거나 가볍게 스트레칭'],
    salt: '점심은 국물·라면 피하고, 바나나·토마토처럼 칼륨 많은 걸로',
    alcohol: '오늘은 커피보다 물을 자주, 해장 라면은 참기',
    cry: '눈가는 냉장고에 넣어 둔 숟가락을 1~2분 대기',
    prone: '오늘 밤엔 바로 누워서, 베개를 조금 높게',
    period: '생리 때는 평소보다 오래 갈 수 있어요. 짠 음식만 조심',
    short: '오늘 밤엔 7시간 자기. 잠이 부족하면 다음 날 또 부어요',
    long: '너무 오래 자도 부어요. 내일은 알람 한 번에 일어나기',
    dry: '물을 안 마시면 몸이 수분을 붙잡아요. 오늘은 조금씩 자주',
  };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  // o: { wake:'07:30', mirror:1~5, f:['salt',...], now: Date }
  function test(o) {
    const pts = (o.f || []).reduce((s, k) => s + (F[k] ? F[k][0] : 0), 0);
    const level = clamp(Math.round(o.mirror || 1) + Math.floor(pts / 2), 1, 5);
    const [h, m] = (o.wake || '07:00').split(':').map(Number), now = o.now || new Date();
    const wake = new Date(now); wake.setHours(h, m, 0, 0);
    if (wake > now) wake.setTime(+now); // 일어난 시각을 미래로 고르면 지금 막 일어난 걸로
    const at = new Date(+wake + HOURS[level - 1] * 3600e3), fast = new Date(+at - (level > 1 ? 30 : 0) * 60e3);
    const hm = d => `${d.getHours() < 12 ? '오전' : '오후'} ${((d.getHours() + 11) % 12) + 1}시${d.getMinutes() ? ' ' + d.getMinutes() + '분' : ''}`;
    const left = Math.round((at - now) / 60e3);
    return {
      level, name: NAMES[level - 1], at: hm(at), fast: hm(fast), left, done: left <= 0,
      tips: [...TIPS.base, ...(o.f || []).filter(k => TIPS[k]).map(k => TIPS[k])],
      warn: level >= 4 ? '며칠째 계속되거나, 한쪽만 붓거나, 다리까지 붓고 숨이 차면 붓기가 아니라 다른 원인일 수 있어요. 병원에 가 보세요.' : '',
    };
  }
  // 귀여운 얼굴 그림. g: 'F'|'M', level 1~5 → 볼이 점점 빵빵, 눈은 점점 작아짐
  function face(g, level) {
    const rx = 92 + level * 13, ry = 112 + level * 3, cy = 175, eye = level >= 4 ? 'line' : 'dot', blush = 0.35 + level * 0.1;
    const hair = g === 'M'
      ? `<path d="M${150 - rx} ${cy - 20} Q150 ${cy - ry - 60} ${150 + rx} ${cy - 20} Q${150 + rx - 10} ${cy - ry + 10} 150 ${cy - ry + 18} Q${150 - rx + 10} ${cy - ry + 10} ${150 - rx} ${cy - 20}Z" fill="#3a2a20"/>`
      : `<path d="M${150 - rx - 14} ${cy + 90} Q${150 - rx - 30} ${cy - ry - 30} 150 ${cy - ry - 22} Q${150 + rx + 30} ${cy - ry - 30} ${150 + rx + 14} ${cy + 90} L${150 + rx - 6} ${cy + 40} Q${150 + rx} ${cy - ry + 20} 150 ${cy - ry + 26} Q${150 - rx} ${cy - ry + 20} ${150 - rx + 6} ${cy + 40}Z" fill="#4a3226"/>`;
    const eyes = eye === 'dot'
      ? `<ellipse cx="118" cy="${cy + 2}" rx="${11 - level}" ry="${14 - level * 1.6}" fill="#2a1d16"/><ellipse cx="182" cy="${cy + 2}" rx="${11 - level}" ry="${14 - level * 1.6}" fill="#2a1d16"/><circle cx="121" cy="${cy - 3}" r="3" fill="#fff"/><circle cx="185" cy="${cy - 3}" r="3" fill="#fff"/>`
      : `<path d="M104 ${cy + 4} q14 -8 28 0 M168 ${cy + 4} q14 -8 28 0" stroke="#2a1d16" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    const mouth = level <= 2 ? `<path d="M138 ${cy + 52} q12 12 24 0" stroke="#b0564a" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<ellipse cx="150" cy="${cy + 56}" rx="${6 + level}" ry="${5 + level}" fill="#b0564a"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 330" width="300" height="330">
      <ellipse cx="150" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffe3cf" stroke="#e9bfa3" stroke-width="3"/>${hair}${eyes}
      <ellipse cx="${150 - rx * 0.62}" cy="${cy + 38}" rx="${18 + level * 2}" ry="12" fill="#ff8f8f" opacity="${blush}"/><ellipse cx="${150 + rx * 0.62}" cy="${cy + 38}" rx="${18 + level * 2}" ry="12" fill="#ff8f8f" opacity="${blush}"/>
      ${mouth}${level >= 3 ? `<text x="${150 + rx - 4}" y="${cy - ry + 34}" font-size="34">💦</text>` : ''}</svg>`;
  }
  return { test, face, NAMES, MIRROR, F, HOURS };
});
