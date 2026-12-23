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
  // 빼는 방법: 종류(cat)별로 골고루. why는 근거 한 줄(효과가 약하거나 전통 요법이면 그렇게 적음)
  const CATS = { cold: '🧊 차갑게', press: '👆 지압·마사지', drink: '🍵 마시기', move: '🚶 움직이기', eat: '🍌 먹기', night: '🌙 오늘 밤' };
  const POOL = [
    ['cold', '찬물 세안 3번 + 마지막은 차가운 물로 10초', '차가우면 혈관이 좁아져 붓기가 덜 보여요'],
    ['cold', '얼음 한 조각을 손수건에 싸서 볼·턱선을 쓸어내리기 1~2분', '피부에 직접 오래 대면 동상 위험, 꼭 감싸서'],
    ['cold', '냉장고에 둔 숟가락 2개를 눈두덩이에 1분', '눈가 붓기에 가장 빠른 방법'],
    ['cold', '차가운 캔이나 물병을 굴리듯 얼굴 마사지', '아이스 롤러가 없으면 이걸로'],
    ['cold', '오이 슬라이스를 눈 위에 5분', '오이 성분보다 차가움 덕이에요. 냉장 보관한 걸로'],
    ['press', '귀 앞 → 턱 아래 → 목 옆 → 쇄골 방향으로 손바닥으로 10번 쓸어내리기', '림프 마사지. 세게 말고 부드럽게'],
    ['press', '쇄골 위 오목한 곳을 손가락으로 10초씩 3번 누르기', '얼굴 수분이 빠져나가는 마지막 길목'],
    ['press', '눈썹 안쪽 끝(찬죽)을 엄지로 5초씩 5번', '전통 지압점. 눈두덩이 붓기에'],
    ['press', '관자놀이(태양혈)를 원 그리며 20번', '전통 지압점. 머리가 맑아지는 느낌'],
    ['press', '콧방울 옆(영향)을 검지로 10초 누르기', '전통 지압점. 볼 붓기에'],
    ['press', '턱 끝에서 귀 밑까지 손가락 관절로 턱선 밀어 올리기 10번', '턱선 붓기에'],
    ['drink', '일어나자마자 미지근한 물 한 컵', '밤새 부족해진 수분을 채우면 몸이 물을 덜 붙잡아요'],
    ['drink', '옥수수수염차 한 잔', '전통적으로 붓기에 마시는 차(연구 근거는 약해요)'],
    ['drink', '팥차나 호박차 한 잔', '전통 붓기 차(연구 근거는 약해요). 당 없는 걸로'],
    ['drink', '녹차나 커피 한 잔까지는 OK', '카페인이 가벼운 이뇨 작용. 단, 두 잔 넘으면 오히려 탈수'],
    ['drink', '오늘 물을 8번 나눠서 조금씩', '한 번에 많이보다 자주가 좋아요'],
    ['move', '10분 걷기 (출근길 한 정거장 먼저 내리기)', '움직이면 혈액순환으로 수분이 빨리 빠져요'],
    ['move', '계단 2층 오르기', '짧고 굵게'],
    ['move', '목을 천천히 좌우·앞뒤로 각 5번, 어깨 으쓱 10번', '목·어깨가 풀려야 얼굴 수분이 내려가요'],
    ['move', '제자리 뛰기나 팔 벌려 뛰기 30초', '심장이 뛰면 순환이 빨라져요'],
    ['move', '고개 숙이는 자세(누워서 폰 보기) 피하기', '얼굴이 아래로 가면 다시 고여요'],
    ['eat', '아침에 바나나 하나', '칼륨이 몸의 나트륨을 내보내요'],
    ['eat', '방울토마토나 오이 한 줌', '칼륨+수분'],
    ['eat', '점심은 국물·라면·찌개 피하기', '나트륨이 다시 붓게 만들어요'],
    ['eat', '수박·참외 같은 수분 많은 과일', '칼륨+수분'],
    ['night', '저녁 7시 이후 짠 음식·야식 참기', '내일 아침이 달라져요'],
    ['night', '베개를 조금 높게, 바로 누워서 자기', '얼굴로 수분이 덜 몰려요'],
    ['night', '7시간 정도 자기', '너무 적게도, 너무 많이도 붓는 원인'],
    ['night', '자기 1시간 전부터는 물 대신 한 모금만', '밤새 고이는 걸 줄여요'],
    ['night', '술 마신 날은 물 한 컵 더 마시고 자기', '알코올은 탈수 → 몸이 물을 붙잡아요'],
  ];
  const FOCUS = { salt: ['eat', 'drink'], alcohol: ['drink', 'night'], cry: ['cold'], prone: ['night'], period: ['eat', 'move'], short: ['night'], long: ['move'], dry: ['drink'] };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  // 종류마다 하나씩(체크한 습관과 관련된 종류는 하나 더), 날짜마다 다르게 → 매일 해도 다른 방법
  function pick(level, f, now) {
    let seed = now.getFullYear() * 400 + now.getMonth() * 32 + now.getDate() + level * 7 + f.length * 13;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const extra = new Set(f.flatMap(k => FOCUS[k] || [])), out = [];
    for (const c of Object.keys(CATS)) {
      if (level === 1 && !['cold', 'drink', 'move'].includes(c) && !extra.has(c)) continue;
      const list = POOL.filter(x => x[0] === c).sort(() => rnd() - 0.5);
      for (const x of list.slice(0, extra.has(c) ? 2 : 1)) out.push({ cat: CATS[c], text: x[1], why: x[2] });
    }
    if (f.includes('cry') && !out.some(x => x.text.includes('숟가락'))) out.unshift({ cat: CATS.cold, text: POOL[2][1], why: POOL[2][2] });
    return out;
  }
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
      tips: pick(level, o.f || [], now),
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
  return { test, face, NAMES, MIRROR, F, HOURS, POOL, CATS };
});
