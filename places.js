// 출생지 검색: '서울특별시 강남구', '서울시 강남', '강남구', '경기도 성남 분당' 처럼 사람마다 다르게 쳐도 찾기
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.Places = factory();
})(this, function () {
  const SIDO = [['서울', '서울특별시|서울시'], ['부산', '부산광역시|부산시'], ['대구', '대구광역시|대구시'], ['인천', '인천광역시|인천시'], ['광주', '광주광역시'],
    ['대전', '대전광역시|대전시'], ['울산', '울산광역시|울산시'], ['세종', '세종특별자치시|세종시'], ['경기', '경기도'], ['강원', '강원특별자치도|강원도'],
    ['충북', '충청북도'], ['충남', '충청남도'], ['전북', '전북특별자치도|전라북도'], ['전남', '전라남도'], ['경북', '경상북도'], ['경남', '경상남도'], ['제주', '제주특별자치도|제주도']];
  const lower = s => s.toLowerCase().trim();
  // 시도 정식 이름을 줄임말로, 끝의 시·군·구는 떼어 낸 낱말들
  function tokens(q) {
    q = lower(q);
    for (const [short, long] of SIDO) q = q.replace(new RegExp(long), short);
    return q.split(/[\s,·]+/).filter(Boolean).map(t => (t.length > 2 ? t.replace(/[시군구]$/, '') : t));
  }
  // 모든 낱말이 이름에 들어 있으면 맞음. 이름 첫 글자부터 맞을수록 위로
  function match(list, q) {
    const ts = tokens(q);
    if (!ts.length) return [];
    const hits = [];
    for (const p of list) {
      const n = lower(p.name).replace(/\s/g, '');
      if (!ts.every(t => n.includes(t))) continue;
      const words = lower(p.name).split(/\s+/);
      hits.push([ts.filter(t => words.some(w => w.startsWith(t))).length, p]);
    }
    return hits.sort((a, b) => b[0] - a[0]).map(h => h[1]);
  }
  return { match, tokens };
});
