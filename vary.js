// 표현 다양화: 문장 하나를 [도입 × 핵심 × 마무리] 조각으로 나눠, 사람마다 다른 조합을 고름
// 같은 사람(같은 seed)은 늘 같은 문장, 다른 사람은 다른 문장. 각 문장 칸은 30가지 이상(테스트로 검사)
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.Vary = factory();
})(this, function () {
  // FNV-1a 32bit
  function hash(s) {
    let h = 0x811c9dc5;
    for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h;
  }
  // seed와 이름(salt)으로 배열에서 하나 고르기
  const pick = (arr, seed, salt) => arr[hash(seed + '|' + salt) % arr.length];
  // parts: [[조각들], [조각들], …] → 각 칸에서 하나씩 골라 이어 붙임
  const compose = (parts, seed, salt, sep = ' ') => parts.map((p, i) => pick(p, seed, salt + '#' + i)).filter(Boolean).join(sep);
  // 가능한 모든 조합(테스트용)
  const all = parts => parts.reduce((acc, p) => acc.flatMap(a => p.map(b => (a && b ? a + ' ' + b : a || b))), ['']);
  // 받침 유무로 조사 선택: josa('정재', '이가') → '정재가'
  const josa = (w, pair) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c >= 0 && c < 11172 && c % 28 ? pair[0] : pair[1]); };
  return { hash, pick, compose, all, josa };
});
