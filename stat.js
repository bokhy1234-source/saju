// 방문·행동 측정: 방문 1번에 한 번, 그 방문에서 일어난 행동 목록을 날짜별 합계로 더함.
// 개인 식별 정보는 없음(유입 경로 이름과 행동 이름만). 저장소는 Cloudflare KV(get/put).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Stat = factory();
})(this, function () {
  const NAME = /^[a-z0-9_]{1,24}$/, MAX = 40;
  // 한국 날짜(UTC+9)로 하루를 자름
  const day = ms => new Date(ms + 9 * 3600e3).toISOString().slice(0, 10);
  // 서버: 들어온 값 검사. 이상하면 null. first: 그 방문의 첫 전송(방문·유입은 이때만 셈)
  function clean(b) {
    if (!b || !NAME.test(b.src) || !Array.isArray(b.ev) || b.ev.length > MAX) return null;
    const ev = [...new Set(b.ev)];
    return ev.every(e => NAME.test(e)) ? { src: b.src, ev, first: b.first === true } : null;
  }
  // shortcut: KV 읽고-더하고-쓰기라 동시에 들어온 방문 몇 건은 빠질 수 있고, 무료 KV는 하루 쓰기 1,000번이 한도. 하루 방문이 수백 명을 넘으면 Workers Analytics Engine으로 옮길 것
  async function add(kv, d, x) {
    const k = 'stat:' + d, cur = JSON.parse((await kv.get(k)) || '{}');
    for (const e of [...(x.first ? ['visit', 'src_' + x.src] : []), ...x.ev]) cur[e] = (cur[e] || 0) + 1;
    await kv.put(k, JSON.stringify(cur), { expirationTtl: 120 * 86400 });
    return cur;
  }
  async function read(kv, now, n) {
    const out = [];
    for (let i = 0; i < n; i++) { const d = day(now - i * 86400e3); out.push({ date: d, c: JSON.parse((await kv.get('stat:' + d)) || '{}') }); }
    return out;
  }
  // 브라우저: 어디서 왔나. ?utm_source=ig 가 있으면 그것, 없으면 이전 페이지 주소로 짐작
  function source(search, referrer, self, ua = '') {
    const u = (new URLSearchParams(search).get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24);
    if (u) return u;
    if (new URLSearchParams(search).get('r') || new URLSearchParams(search).get('with') || new URLSearchParams(search).get('vs')) return 'friend';
    // 인스타·카톡 등 앱 안 브라우저는 출처를 안 넘기는 일이 많아 앱 이름표(UA)로 먼저 봄 → 꼬리표 없이 주소 하나로 충분
    for (const [k, re] of [['ig', /Instagram/], ['kakao', /KAKAOTALK/i], ['naver', /NAVER\(inapp/], ['fb', /FBAN|FBAV/], ['tt', /musical_ly|BytedanceWebview|TikTok/i]]) if (re.test(ua)) return k;
    let h = '';
    try { h = new URL(referrer).hostname; } catch (x) { return 'direct'; }
    for (const [k, re] of [['ig', /instagram/], ['kakao', /kakao/], ['naver', /naver/], ['google', /google/], ['yt', /youtube|youtu\.be/], ['tt', /tiktok/], ['fb', /facebook/], ['x', /(^|\.)(t\.co|x\.com|twitter\.com)$/]]) if (re.test(h)) return k;
    return h === self ? 'direct' : 'other';
  }
  return { day, clean, add, read, source };
});
