// 아빠 숨 비누방울: 마이크 소리 세기로 '부는 중'을 판정하고, 녹음한 목소리 앞 무음을 자름
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.Blow = factory();
})(this, function () {
  // rms(0~1)를 받아 평소 잡음보다 ratio배 이상 크면 0.2~1 세기, 아니면 0.
  // 바탕 잡음은 조용할 때 빨리, 시끄러울 때 아주 천천히 배움(몇 초 부는 건 그대로, 계속 시끄러운 방은 적응)
  function detector({ ratio = 3, floor = 0.02 } = {}) {
    let base = 0.01;
    return rms => {
      const cut = Math.max(base * ratio, floor), loud = rms > cut, k = loud ? 0.002 : 0.02;
      base = base * (1 - k) + rms * k;
      return loud ? Math.min(1, 0.2 + (rms - cut) / (cut * 3)) : 0;
    };
  }
  // 처음으로 thr를 넘는 샘플 위치(없으면 0)
  function trimStart(samples, thr = 0.05) {
    for (let i = 0; i < samples.length; i++) if (Math.abs(samples[i]) > thr) return i;
    return 0;
  }
  return { detector, trimStart };
});
