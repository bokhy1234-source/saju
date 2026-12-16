// 해석 엔진: 팔자 → 십신·신강약·용신(억부) → 규칙 기반 해석 문장
// 학파: 억부용신 단순화 + 조후 보조. shortcut: 격국·합화·지장간 비중은 미반영, 전문가 검수 후 확장
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.Reading = factory();
})(this, function () {
  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  const ELS = '木火土金水'; // 상생 순서: 木→火→土→金→水→木
  const elOfGan = g => ELS[Math.floor(GAN.indexOf(g) / 2)];
  const MAIN = '癸己甲乙戊丙丁己庚辛戊壬'; // 지지 본기(대표 천간)
  const stemOf = ch => (GAN.includes(ch) ? ch : MAIN[ZHI.indexOf(ch)]);
  const el = ch => elOfGan(stemOf(ch));
  const yang = ch => GAN.indexOf(stemOf(ch)) % 2 === 0;
  const clash = (a, b) => Math.abs(ZHI.indexOf(a) - ZHI.indexOf(b)) === 6;
  const LIUHE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
  const KO = { 木: '목(나무)', 火: '화(불)', 土: '토(흙)', 金: '금(쇠)', 水: '수(물)' };

  // 일간 기준 다른 글자의 십신
  const GROUP = ['비겁', '식상', '재성', '관성', '인성'];
  const NAMES = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];
  const relIdx = (me, ch) => (ELS.indexOf(el(ch)) - ELS.indexOf(elOfGan(me)) + 5) % 5;
  const tenGod = (me, ch) => NAMES[relIdx(me, ch)][yang(me) === yang(ch) ? 0 : 1];
  const groupEl = (me, gi) => ELS[(ELS.indexOf(elOfGan(me)) + gi) % 5];

  const DAY_MASTER = {
    甲: ['큰 나무', '곧게 위로 자라는 사람입니다. 앞장서서 시작하는 힘이 있고, 한번 정한 방향은 잘 바꾸지 않습니다. 다만 자존심이 강해 굽혀야 할 때 굽히지 못해 손해를 봅니다.'],
    乙: ['풀과 덩굴', '부드럽게 휘어지며 끝내 살아남는 사람입니다. 눈치가 빠르고 사람 사이를 잘 엮지만, 결정을 미루다 기회를 놓치는 일이 잦습니다.'],
    丙: ['태양', '숨김없이 밝고 솔직한 사람입니다. 어디서든 눈에 띄고 분위기를 이끌지만, 쉽게 달아오르고 쉽게 식어 마무리가 약합니다.'],
    丁: ['촛불', '조용히 한곳을 오래 비추는 사람입니다. 섬세하고 배려가 깊지만, 서운한 일을 말하지 않고 속으로 오래 태웁니다.'],
    戊: ['큰 산', '무게감 있고 믿음직한 사람입니다. 사람들이 기대러 오지만, 고집이 세고 속마음을 잘 드러내지 않아 답답하다는 말을 듣습니다.'],
    己: ['기름진 논밭', '실속 있고 꼼꼼하게 사람과 일을 키워내는 사람입니다. 현실 감각이 좋지만, 걱정이 많고 손해 볼까 계산하느라 스스로를 지치게 합니다.'],
    庚: ['바위와 쇠', '결단력과 의리가 강한 사람입니다. 옳고 그름이 분명해 믿음을 얻지만, 말이 직설적이라 모르는 사이 적을 만듭니다.'],
    辛: ['다듬어진 보석', '섬세하고 감각이 뛰어난 사람입니다. 기준이 높아 결과물이 좋지만, 예민하고 완벽주의라 작은 말에도 오래 상처받습니다.'],
    壬: ['큰 강과 바다', '스케일이 크고 머리가 빠른 사람입니다. 자유롭게 흘러야 힘이 나지만, 한곳에 오래 머물지 못하고 속을 알 수 없다는 말을 듣습니다.'],
    癸: ['이슬과 비', '조용히 스며드는 직관과 공감의 사람입니다. 남의 마음을 잘 읽지만, 생각이 많아 혼자 끙끙 앓는 시간이 깁니다.'],
  };
  const MANY = {
    비겁: ['독립심과 경쟁심이 강해 내 일을 내 방식대로 해야 직성이 풀립니다.', '자영업, 프리랜서, 영업, 스포츠처럼 스스로 뛰는 일', '돈이 들어와도 사람에게 나가기 쉽습니다. 동업과 보증은 특히 조심하세요.'],
    식상: ['말과 표현, 아이디어가 넘치고 재능을 드러낼 때 빛납니다.', '말·글·콘텐츠, 교육, 요리, 서비스, 기획처럼 표현하는 일', '재능을 돈으로 바꾸는 힘이 있습니다. 벌이가 아이디어에서 나옵니다.'],
    재성: ['현실 감각이 뛰어나고 돈과 사람의 흐름을 잘 읽습니다.', '사업, 금융, 유통, 부동산, 마케팅처럼 숫자와 흐름을 다루는 일', '돈 냄새를 잘 맡습니다. 다만 욕심이 앞서면 무리한 투자로 이어집니다.'],
    관성: ['책임감이 강하고 조직과 규칙 안에서 인정받습니다.', '공직, 대기업, 관리직, 법·행정처럼 체계 안의 일', '월급처럼 안정된 수입이 맞습니다. 명예가 오르면 돈은 따라옵니다.'],
    인성: ['생각이 깊고 배우는 것을 좋아하며 어른의 도움을 잘 받습니다.', '교육, 연구, 상담, 의료, 자격증 기반 전문직', '문서와 자격이 재산입니다. 부동산이나 계약에서 이득을 봅니다.'],
  };
  const NONE = {
    비겁: '혼자 버티는 힘이 약해 남의 눈치를 많이 봅니다. 내 편이 되어줄 사람을 꼭 곁에 두세요.',
    식상: '하고 싶은 말을 삼키는 편입니다. 표현하지 않으면 아무도 모릅니다.',
    재성: '돈 관리에 무심한 편입니다. 자동 저축처럼 저절로 모이는 장치가 필요합니다.',
    관성: '규칙과 간섭을 싫어합니다. 조직보다 내 이름으로 하는 일이 맞습니다.',
    인성: '도움을 받기보다 스스로 해결하는 편입니다. 계약서와 문서는 두 번 확인하세요.',
  };
  const SPOUSE = {
    비견: '친구 같은 대등한 상대', 겁재: '뜨겁지만 주도권을 다투는 상대', 식신: '편안하고 다정한, 함께 먹고 노는 상대',
    상관: '말이 잘 통하지만 말로 상처 주기 쉬운 상대', 편재: '활동적이고 매력 있는 자유로운 상대', 정재: '성실하고 현실적인 상대',
    편관: '카리스마가 강해 끌리지만 긴장감 있는 상대', 정관: '반듯하고 책임감 있는 상대', 편인: '독특하고 생각이 깊은, 거리감 있는 상대', 정인: '나를 챙기고 보살펴 주는 상대',
  };
  const PERIOD = {
    비견: '내 힘으로 밀고 나가는 시기입니다. 독립과 경쟁이 함께 오니 동업은 신중하게.',
    겁재: '경쟁과 지출이 커지는 시기입니다. 과감함은 좋지만 돈을 빌려주거나 보증은 피하세요.',
    식신: '여유와 표현의 시기입니다. 새로운 일을 시작하고 재능을 보여주기 좋습니다.',
    상관: '변화와 돌파의 시기입니다. 이직·창작에 좋지만 윗사람과의 말다툼을 조심하세요.',
    편재: '큰돈이 움직이는 시기입니다. 사업·투자·이동이 많아지니 들어온 만큼 지키세요.',
    정재: '안정된 수입과 저축의 시기입니다. 꾸준히 쌓은 것이 결실로 돌아옵니다.',
    편관: '압박과 책임이 커지는 시기입니다. 힘들지만 버티면 한 단계 올라섭니다.',
    정관: '인정과 승진, 명예의 시기입니다. 규칙을 지키는 만큼 자리가 생깁니다.',
    편인: '방향을 다시 고민하는 시기입니다. 공부와 직감이 깊어지지만 외로움도 따릅니다.',
    정인: '도움과 문서의 시기입니다. 자격증·계약·집 문제에서 좋은 소식이 옵니다.',
  };
  const LUCK = { 木: ['초록', '동쪽', '3, 8'], 火: ['빨강', '남쪽', '2, 7'], 土: ['노랑·베이지', '가운데(집 근처)', '5, 10'], 金: ['흰색·은색', '서쪽', '4, 9'], 水: ['검정·남색', '북쪽', '1, 6'] };
  const ORGAN = { 木: '간·담, 눈, 근육', 火: '심장·혈관, 혈압', 土: '위장, 소화기', 金: '폐·대장, 피부, 호흡기', 水: '신장·방광, 허리, 생식기' };

  function analyze(c) {
    const me = c.pillars.day[0], P = c.pillars;
    // 글자 목록: [글자, 가중치]. 일간 제외, 월지(월령)는 3배
    const chars = [[P.year[0], 1], [P.year[1], 1], [P.month[0], 1], [P.month[1], 3], [P.day[1], 1]];
    if (P.hour) chars.push([P.hour[0], 1], [P.hour[1], 1]);
    const groupCount = [0, 0, 0, 0, 0], groupW = [0, 0, 0, 0, 0];
    chars.forEach(([ch, w]) => { const r = relIdx(me, ch); groupCount[r]++; groupW[r] += w; });
    const total = groupW.reduce((a, b) => a + b, 0);
    const support = groupW[0] + groupW[4];
    const strong = support / total >= 0.5;
    // 억부: 강하면 설기·극하는 쪽(식상·재·관), 약하면 돕는 쪽(인성·비겁) 중 가장 부족한 기운
    const pickFrom = strong ? [1, 2, 3] : [4, 0];
    const yongG = pickFrom.reduce((a, b) => (groupCount[b] < groupCount[a] ? b : a));
    const giG = (strong ? [0, 4] : [1, 2, 3]).reduce((a, b) => (groupW[b] > groupW[a] ? b : a));
    return { me, groupCount, strong, supportPct: Math.round(support / total * 100), yong: groupEl(me, yongG), yongG, gi: groupEl(me, giG), giG };
  }

  const tone = (a, chs) => {
    const els = chs.map(el), heui = ELS[(ELS.indexOf(a.yong) + 4) % 5];
    const good = els.filter(e => e === a.yong || e === heui).length, bad = els.filter(e => e === a.gi).length;
    return good > bad ? ['좋음', '흐름이 나를 돕습니다.'] : bad > good ? ['주의', '힘이 드는 흐름이니 무리하지 마세요.'] : ['보통', '좋고 나쁨이 섞인 흐름입니다.'];
  };
  // 받침 유무로 조사 선택: josa('정재', '이가') → '정재가'
  const josa = (w, pair) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c >= 0 && c < 11172 && c % 28 ? pair[0] : pair[1]); };
  const yearGZ = y => GAN[(y - 4) % 10] + ZHI[(y - 4) % 12];
  // 양력 m월의 대표 월주(그달 절입 이후 기준): 1월=丑월(전년도 간), 2월=寅월 …
  function monthGZ(y, m) {
    const yy = m === 1 ? y - 1 : y, k = m === 1 ? 11 : m - 2;
    const start = ((GAN.indexOf(yearGZ(yy)[0]) % 5) * 2 + 2) % 10;
    return GAN[(start + k) % 10] + ZHI[m % 12];
  }
  const THEME = { 비견: '독립과 경쟁', 겁재: '경쟁과 지출', 식신: '여유와 표현', 상관: '변화와 돌파', 편재: '큰돈과 이동', 정재: '안정과 저축', 편관: '압박과 책임', 정관: '인정과 승진', 편인: '고민과 공부', 정인: '도움과 문서' };
  const PAST_TONE = { 좋음: '비교적 순탄하게 풀렸던 때입니다.', 보통: '좋고 나쁨이 섞였던 때입니다.', 주의: '마음고생이 컸던 때입니다.' };
  const event = (z, dayZ) => clash(z, dayZ) ? ' 거처나 직장, 관계에 큰 변동 수가 있습니다.' : LIUHE[z] === dayZ ? ' 새로운 인연이나 계약이 들어옵니다.' : '';

  // 사주로 본 타고난 성향(Big Five 비교용): 1 높음, 0 보통, -1 낮음
  // shortcut: 십신 개수 기반 단순 점수, 성격검사 데이터가 쌓이면 가중치 보정
  function traits(a, me) {
    const g = a.groupCount, lv = (x, hi, lo) => (x >= hi ? 1 : x <= lo ? -1 : 0);
    return {
      E: lv(g[1] + g[2] - g[4] + (yang(me) ? 1 : -1), 2, 0),
      A: lv(g[4] + g[1] - (a.strong ? g[0] : 0), 3, 1),
      C: lv(g[3] + g[2] - g[1], 2, 0),
      N: lv((a.strong ? -1 : 1) + g[3] - g[2], 2, 0),
      O: lv(g[1] + g[4] - g[3], 3, 1),
    };
  }

  function read(c, now = new Date().getFullYear(), monthNow = new Date().getMonth() + 1) {
    const a = analyze(c), me = a.me, P = c.pillars;
    const [img, persona] = DAY_MASTER[me];
    const top = [0, 1, 2, 3, 4].reduce((x, y) => (a.groupCount[y] > a.groupCount[x] ? y : x));
    const missing = [0, 1, 2, 3, 4].filter(g => a.groupCount[g] === 0);
    const female = c.input.gender === 'F';
    const spouseG = female ? 3 : 2, spouseN = a.groupCount[spouseG];
    const spouseGod = tenGod(me, P.day[1]);
    const monthZ = P.month[1];
    const season = '寅卯辰'.includes(monthZ) ? '봄' : '巳午未'.includes(monthZ) ? '여름' : '申酉戌'.includes(monthZ) ? '가을' : '겨울';
    const zero = Object.keys(c.elements).filter(k => c.elements[k] === 0);
    const weak = zero.length ? zero : [Object.keys(c.elements).reduce((x, y) => (c.elements[y] < c.elements[x] ? y : x))];
    const birth = c.input.year;
    const ages = d => `${d.startYear - birth}~${d.startYear - birth + 9}세 (${d.startYear}~${d.startYear + 9}년)`;

    const persona_ = `${KO[elOfGan(me)].split('(')[0]}의 기운, <b>${img}</b> 같은 사람입니다. ${persona}<br><br>` +
      `${MANY[GROUP[top]][0]} ${missing.length ? NONE[GROUP[missing[0]]] : ''}<br><br>` +
      (a.strong ? '스스로 밀고 나가는 힘이 강한 사주입니다. 그 힘을 쓸 곳(일·성과)이 있어야 운이 풀립니다.' : '혼자보다 사람과 배움의 도움을 받을 때 운이 풀리는 사주입니다. 무리해서 다 떠안지 마세요.');

    // 지나온 길: 지금 이전의 대운별
    const past = c.daYun.filter(d => d.startYear + 9 < now && d.startYear - birth >= 5).map(d => {
      const [t] = tone(a, [d.ganZhi[0], d.ganZhi[1]]);
      return { from: d.startYear, to: d.startYear + 9, label: ages(d), tone: t, text: `<b>${THEME[tenGod(me, d.ganZhi[0])]}</b>의 시기였습니다. ${PAST_TONE[t]}` };
    });

    // 앞으로: 지금 대운, 올해·내년, 다음 12개월, 다음 대운
    const dy = c.daYun.filter(d => d.startYear <= now).pop(), next = c.daYun.find(d => d.startYear > now);
    const future = [];
    if (dy) { const [t, tt] = tone(a, [dy.ganZhi[0], dy.ganZhi[1]]); future.push({ label: `지금의 10년 · ${ages(dy)}`, tone: t, text: `${PERIOD[tenGod(me, dy.ganZhi[0])]} ${tt}` }); }
    const years = monthNow >= 11 ? [now + 1, now + 2] : [now, now + 1];
    years.forEach(y => { const gz = yearGZ(y), [t, tt] = tone(a, [gz[0], gz[1]]); future.push({ label: `${y}년`, tone: t, text: `${PERIOD[tenGod(me, gz[0])]}${event(gz[1], P.day[1])} ${tt}` }); });
    if (next) { const [t] = tone(a, [next.ganZhi[0], next.ganZhi[1]]); future.push({ label: `다음 10년 · ${ages(next)}`, tone: t, text: `<b>${THEME[tenGod(me, next.ganZhi[0])]}</b>의 시기로 넘어갑니다.` }); }
    const months = [];
    for (let k = 0; k < 12; k++) {
      const m = (monthNow - 1 + k) % 12 + 1, y = now + Math.floor((monthNow - 1 + k) / 12), gz = monthGZ(y, m), [t] = tone(a, [gz[0], gz[1]]);
      months.push({ label: `${y}년 ${m}월`, tone: t, text: THEME[tenGod(me, gz[0])] + (clash(gz[1], P.day[1]) ? ' · 변동 수' : LIUHE[gz[1]] === P.day[1] ? ' · 인연·계약' : '') });
    }
    const goodM = months.filter(x => x.tone === '좋음').map(x => x.label.split(' ')[1]), badM = months.filter(x => x.tone === '주의').map(x => x.label.split(' ')[1]);

    const g = MANY[GROUP[top]];
    const topics = [];
    topics.push(['재물운', (a.strong ? '재물을 감당할 힘이 있는 사주입니다. ' : a.groupCount[2] >= 3 ? '돈이 눈앞에 많이 오가지만 내 힘보다 커서 새어 나가기 쉽습니다. 규모보다 지키는 것이 먼저입니다. ' : '큰돈보다 꾸준히 쌓는 돈이 맞는 사주입니다. ') + g[2]]);
    topics.push(['일과 적성', `잘 맞는 분야: <b>${g[1]}</b>.<br>${a.groupCount[3] ? '' : '윗사람 밑에서 오래 버티기보다 '}${a.groupCount[1] ? '내 재능을 드러낼수록 기회가 옵니다.' : '실력을 조용히 쌓아 증명하는 방식이 맞습니다.'}`]);
    topics.push(['연애와 배우자', `<b>${josa(SPOUSE[spouseGod], '과와')}</b> 인연이 깊은 사주입니다. ` +
      (spouseN === 0 ? '인연을 기다리기보다 직접 찾아 나설 때 이어집니다.' : spouseN >= 3 ? '인연은 많지만 고르기 어렵습니다. 끌림보다 신뢰를 기준으로 고르세요.' : '때가 되면 자연스럽게 이어지는 인연입니다.')]);
    topics.push(['건강', `<b>${weak.map(e => ORGAN[e]).join(' / ')}</b> 쪽을 미리 챙기면 좋습니다.` +
      (season === '여름' && !c.elements.水 ? ' 몸에 열이 많은 편이니 물을 자주 드세요.' : season === '겨울' && !c.elements.火 ? ' 몸이 찬 편이니 따뜻하게 지내세요.' : '') +
      '<br><small>운세로 보는 경향일 뿐, 건강 문제는 꼭 의사와 상의하세요.</small>']);
    const [color, dir, num] = LUCK[a.yong];
    topics.push(['나에게 맞는 기운', `행운의 색 <b>${color}</b> · 방향 <b>${dir}</b> · 숫자 <b>${num}</b>`]);

    const cur = future[0];
    const summary = `<b>${img}</b> 같은 사람. ${cur ? `지금은 <b>${THEME[tenGod(me, dy.ganZhi[0])]}</b>의 10년을 지나고 있고, ` : ''}` +
      `${years[0]}년은 <b>${future.find(f => f.label === `${years[0]}년`).tone}</b>입니다.` +
      (goodM.length ? ` 앞으로 1년 중 <b>${goodM.slice(0, 3).join(', ')}</b>이 좋습니다.` : '') + (badM.length ? ` <b>${badM.slice(0, 2).join(', ')}</b>은 조심하세요.` : '');

    return { analysis: a, summary, persona: persona_, past, future, months, topics, traits: traits(a, me), yearTone: future.find(f => f.label === `${years[0]}년`).tone, year: years[0] };
  }

  return { tenGod, analyze, read, yearGZ, monthGZ, josa };
});
