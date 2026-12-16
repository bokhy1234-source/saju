// 성격검사(Big Five, 5요인): 20문항 1~10점 → 5가지 성향 → 사주 성향과 비교
// 문항은 공개 IPIP 성격 척도의 개념을 바탕으로 직접 쓴 상황형 문장
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.BigFive = factory();
})(this, function () {
  // [성향, 문장, 역문항] 성향마다 4문항(정 2 · 역 2)
  const ITEMS = [
    ['E', '처음 보는 사람들 모임에서도 내가 먼저 말을 거는 편이다', false],
    ['A', '남이 힘들어하면 내 일을 미뤄서라도 돕는다', false],
    ['C', '할 일은 미리 계획을 세워서 끝낸다', false],
    ['N', '작은 일에도 걱정이 오래 간다', false],
    ['O', '새로운 장소, 음식, 경험을 일부러 찾아다닌다', false],
    ['E', '주말엔 사람을 만나기보다 혼자 쉬는 게 좋다', true],
    ['A', '손해 보는 일에는 분명하게 싫다고 말한다', true],
    ['C', '마감이 닥쳐야 일이 손에 잡힌다', true],
    ['N', '기분 나쁜 일이 있어도 금방 잊는다', true],
    ['O', '익숙한 방식이 제일 편하다', true],
    ['E', '여럿이 있을 때 분위기를 띄우는 쪽이다', false],
    ['A', '다른 사람의 기분 변화를 금방 알아챈다', false],
    ['C', '물건은 늘 제자리에 둔다', false],
    ['N', '기분이 하루에도 여러 번 오르내린다', false],
    ['O', '예술, 철학처럼 정답 없는 이야기가 재미있다', false],
    ['E', '모임에서는 주로 듣는 쪽이다', true],
    ['A', '남의 사정보다 내 일이 먼저다', true],
    ['C', '약속 시간에 자주 늦는다', true],
    ['N', '긴장되는 자리에서도 침착한 편이다', true],
    ['O', '상상보다는 눈앞의 현실이 중요하다', true],
  ];
  const SCALE = ['전혀 아니다', '매우 그렇다'];
  const TRAIT = {
    E: ['사교성', '사람들 속에서 힘을 얻는', '혼자 있을 때 힘을 채우는'],
    A: ['배려심', '남을 먼저 챙기는', '내 것을 분명히 지키는'],
    C: ['성실성', '계획대로 꾸준히 해내는', '그때그때 몰아서 해내는'],
    N: ['예민함', '감정의 파도를 크게 느끼는', '쉽게 흔들리지 않는'],
    O: ['호기심', '새로운 것에 끌리는', '익숙한 것을 지키는'],
  };

  // answers: ITEMS 순서대로 1(전혀 아니다)~10(매우 그렇다)
  // percent: 성향별 0~100(역문항은 11-점수), level: 60 이상 1, 40 이하 -1, 그 사이 0
  function percent(answers) {
    if (answers.length !== ITEMS.length || answers.some(v => !Number.isInteger(v) || v < 1 || v > 10)) throw new Error('모든 문항에 답해 주세요');
    const sum = { E: 0, A: 0, C: 0, N: 0, O: 0 }, n = { E: 0, A: 0, C: 0, N: 0, O: 0 };
    ITEMS.forEach(([t, , rev], i) => { sum[t] += rev ? 11 - answers[i] : answers[i]; n[t]++; });
    const pct = {};
    for (const t in sum) pct[t] = Math.round((sum[t] / n[t] - 1) / 9 * 100);
    return pct;
  }
  function score(answers) {
    const pct = percent(answers), level = {};
    for (const t in pct) level[t] = pct[t] >= 60 ? 1 : pct[t] <= 40 ? -1 : 0;
    return level;
  }
  // 점수 구간별 한 줄 해석
  const BAND = ['아주 뚜렷하게', '꽤', '살짝', '꽤', '아주 뚜렷하게'];
  const band = p => BAND[p >= 80 ? 4 : p >= 60 ? 3 : p > 40 ? 2 : p > 20 ? 1 : 0];

  // 사주 성향(saju)과 검사 결과(test) 비교 문장
  function compare(saju, test) {
    return Object.keys(TRAIT).map(t => {
      const [name, hi, lo] = TRAIT[t], s = saju[t], x = test[t];
      const now = x > 0 ? hi : x < 0 ? lo : '';
      let text, match;
      if (s === x || s === 0 || x === 0) {
        match = true;
        text = x === 0 ? `상황에 따라 달라지는 편이에요. 사주도 ${s > 0 ? hi : s < 0 ? lo : '한쪽으로 치우치지 않은'} 쪽이라 크게 어긋나지 않아요.`
          : `사주에 타고난 대로, <b>${now}</b> 사람으로 살고 있어요.`;
      } else {
        match = false;
        text = x > s
          ? `타고난 기질은 ${lo} 쪽인데, 지금은 <b>${hi}</b> 사람이에요. 스스로 노력해서 키운 힘이에요.`
          : `타고난 기질은 ${hi} 쪽인데, 지금은 <b>${lo}</b> 사람이에요. 그 기운을 아껴 두었거나 환경이 눌러 온 거예요.`;
      }
      return { trait: t, name, match, text };
    });
  }

  return { ITEMS, TRAIT, SCALE, score, percent, band, compare };
});
