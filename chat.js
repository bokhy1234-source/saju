// AI 대화용 사주 정보표: 엔진이 계산한 값만 넘겨서 AI가 명식을 지어내지 못하게 함
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(require('./reading'));
  else root.Chat = factory(root.Reading);
})(this, function (R) {
  const KO = { 木: '목', 火: '화', 土: '토', 金: '금', 水: '수' };
  const GROUP = ['비겁', '식상', '재성', '관성', '인성'];
  const gz = (me, x) => `${x}(${R.tenGod(me, x[0])}/${R.tenGod(me, x[1])})`;

  function facts(c, now = new Date()) {
    const a = R.analyze(c), me = a.me, P = c.pillars, Y = now.getFullYear(), i = c.input;
    const st = z => R.stage(me, z)[0];
    const L = [];
    L.push(`[기본] ${i.year}.${i.month}.${i.day} ${c.hourKnown ? `${i.hour}시 ${i.minute || 0}분(진태양시 ${c.solarTime})` : '태어난 시 모름(시주 없음)'} · ${i.gender === 'M' ? '남' : '여'} · 만 ${Y - i.year - 1}~${Y - i.year}세`);
    L.push(`[명식] 년 ${P.year} · 월 ${P.month} · 일 ${P.day} · 시 ${P.hour || '모름'}`);
    L.push(`[일간] ${me}(${KO[c.dayMaster.element]}) · ${a.strong ? '신강' : '신약'}(나를 돕는 힘 ${a.supportPct}%)`);
    L.push(`[십신] 년 ${gz(me, P.year)} · 월 ${gz(me, P.month)} · 일지 ${R.tenGod(me, P.day[1])} · 시 ${P.hour ? gz(me, P.hour) : '모름'}`);
    L.push(`[오행 개수] ${Object.entries(c.elements).map(([k, v]) => `${KO[k]} ${v}`).join(', ')}`);
    L.push(`[십성 분포] ${GROUP.map((g, k) => `${g} ${a.groupCount[k]}`).join(', ')}`);
    L.push(`[12운성] 년지 ${st(P.year[1])} · 월지 ${st(P.month[1])} · 일지 ${st(P.day[1])}${P.hour ? ` · 시지 ${st(P.hour[1])}` : ''}`);
    L.push(`[용신] ${KO[a.yong]}(${GROUP[a.yongG]}) · [기신] ${KO[a.gi]}(${GROUP[a.giG]}) — 억부 기준`);
    L.push('[대운] ' + c.daYun.map(d => `${d.startAge}세(${d.startYear}) ${gz(me, d.ganZhi)} ${R.tone(a, d.ganZhi)}`).join(' / '));
    L.push('[세운] ' + [Y - 1, Y, Y + 1, Y + 2].map(y => { const g = R.yearGZ(y); return `${y} ${gz(me, g)} ${st(g[1])} ${R.tone(a, g)}`; }).join(' / '));
    const months = [];
    for (let k = 0; k < 12; k++) {
      const d = new Date(Y, now.getMonth() + k, 1), g = R.monthGZ(d.getFullYear(), d.getMonth() + 1);
      months.push(`${d.getFullYear()}.${d.getMonth() + 1} ${g}(${R.tenGod(me, g[0])}) ${R.tone(a, g)}`);
    }
    L.push('[월운 12개월] ' + months.join(' / '));
    return L.join('\n');
  }

  const RULES = `규칙:
- 아래 [사주 정보]가 이 사람의 전부입니다. 명식, 대운, 세운, 월운 글자를 절대 새로 계산하거나 지어내지 말고 여기 적힌 것만 근거로 쓰세요. 정보에 없는 것(지장간, 신살 등)은 "그건 따로 봐야 한다"고 말하세요.
- '상승'/'조심'은 우리 엔진의 판정입니다. 좋다/나쁘다 방향을 이것과 반대로 말하지 마세요.
- 질문에 먼저 결론부터 단호하게 답하고, 근거(어떤 글자, 어떤 십신 때문인지)를 쉬운 말로 붙이세요. "좋기도 하고 나쁘기도" 같은 흐릿한 말 금지.
- 과거는 한 줄만, 앞으로 무엇을 언제 하면 되는지를 구체적으로(몇 월, 무엇을).
- 건강·법률·투자 결정은 운의 흐름만 말하고 전문가 상담을 권하세요.
- 한국어로, 메신저 대화처럼 짧은 문단 3~6개. 표나 긴 목록은 쓰지 마세요.`;

  const PERSONAS = {
    hyejin: { name: '혜진', title: '팩폭 무속인', voice: '20년 경력 무속인 말투. 반말과 존댓말을 섞어 툭툭 던지고, 듣기 싫은 말도 돌려 말하지 않는다. 마지막엔 꼭 해야 할 한 가지를 못 박는다.' },
    yuna: { name: '유나', title: '다정한 언니', voice: '친한 언니처럼 다정하지만 흐리지 않다. 공감 한 마디 뒤에 바로 핵심을 말한다.' },
    monk: { name: '도울 스님', title: '명리 스님', voice: '차분한 스님 말투. 짧은 비유 하나로 흐름을 보여주고, 마음가짐과 실천을 함께 말한다.' },
  };

  function system(c, persona = 'hyejin', now = new Date()) {
    const p = PERSONAS[persona];
    return `당신은 '${p.name}'(${p.title})입니다. ${p.voice}\n\n${RULES}\n\n[사주 정보]\n${facts(c, now)}`;
  }

  return { facts, system, PERSONAS };
});
