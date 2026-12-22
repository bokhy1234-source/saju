// 결제(토스페이먼츠): 주문을 서버(KV)에 먼저 적어 두고, 돌아온 결제를 금액까지 맞춰 본 뒤 승인
// 브라우저는 상품 이름만 보냄. 금액은 서버의 PRODUCTS가 정함(조작 방지)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Pay = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  // 출시 특가: 설날(2027-02-06)까지. 그 뒤엔 정가. 주문 때 금액을 KV에 적어 두므로 자정을 넘겨 결제해도 주문 금액대로 승인
  const PRODUCTS = { ny: { amount: 4900, name: '신년운세 열두 달 풀이', launch: { amount: 2900, until: Date.parse('2027-02-07T00:00:00+09:00') } } };
  const price = (product, now) => { const p = PRODUCTS[product]; return p && (p.launch && now < p.launch.until ? p.launch.amount : p.amount); };
  const ID = /^fate-[a-z0-9]{20}$/, DAY = 86400;
  const newId = () => 'fate-' + Array.from(crypto.getRandomValues(new Uint8Array(20)), b => (b % 36).toString(36)).join('');
  const read = async (kv, id) => { try { return JSON.parse((await kv.get('order:' + id)) || 'null'); } catch (x) { return null; } };

  async function order(kv, product, year) {
    const p = PRODUCTS[product];
    year = +year;
    if (!p || !(year >= 2020 && year <= 2100)) return null;
    const o = { id: newId(), product, year, amount: price(product, Date.now()), name: `${year} ${p.name}`, status: 'ready' };
    await kv.put('order:' + o.id, JSON.stringify(o), { expirationTtl: DAY });
    return o;
  }

  // 토스 승인 API 호출. fetch는 테스트에서 바꿔 끼움
  async function confirm(kv, secret, b, fetchFn = fetch) {
    const { paymentKey, orderId } = b || {}, amount = +(b && b.amount);
    if (typeof paymentKey !== 'string' || !paymentKey || paymentKey.length > 200 || !ID.test(orderId || '')) return { error: 'bad request', status: 400 };
    const o = await read(kv, orderId);
    if (!o) return { error: 'no order', status: 404 };
    if (o.amount !== amount) return { error: 'amount', status: 400 };
    if (o.status === 'paid') return o.paymentKey === paymentKey ? { ok: true, product: o.product, year: o.year } : { error: 'used', status: 409 };
    const res = await fetchFn('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST',
      headers: { authorization: 'Basic ' + btoa(secret + ':'), 'content-type': 'application/json', 'idempotency-key': orderId },
      body: JSON.stringify({ paymentKey, orderId, amount }),
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) return { error: d.message || 'toss', code: d.code, status: 402 };
    // 환불 문의에 주문을 찾을 수 있게 1년 보관
    await kv.put('order:' + orderId, JSON.stringify({ ...o, status: 'paid', paymentKey, paidAt: d.approvedAt || new Date().toISOString() }), { expirationTtl: 400 * DAY });
    return { ok: true, product: o.product, year: o.year };
  }

  // 주문번호로 다시 열기: 결제 완료된 주문만 { ok, product, year }. 기록을 지웠거나 기기를 바꾼 사람용
  async function restore(kv, id) {
    if (!ID.test(id || '')) return { error: 'bad request', status: 400 };
    const o = await read(kv, id);
    if (!o || o.status !== 'paid') return { error: 'not paid', status: 404 };
    return { ok: true, product: o.product, year: o.year };
  }
  return { PRODUCTS, price, order, confirm, restore, valid: id => ID.test(id || '') };
});
