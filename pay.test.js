const test = require('node:test');
const assert = require('node:assert');
const Pay = require('./pay');
const kv = () => { const m = new Map(); return { m, get: async k => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); } }; };
const toss = (ok, body = {}) => { const calls = []; const f = async (url, o) => { calls.push({ url, o }); return { ok, json: async () => body }; }; f.calls = calls; return f; };

test('결제: 금액은 서버가 정하고, 이상한 상품·연도는 거절', async () => {
  const db = kv();
  const o = await Pay.order(db, 'ny', 2027);
  assert.ok(Pay.valid(o.id));
  assert.equal(o.amount, Pay.price('ny', Date.now()));
  assert.equal(Pay.price('ny', Date.parse('2027-02-06T23:59:59+09:00')), 2900, '설날 당일까지 특가');
  assert.equal(Pay.price('ny', Date.parse('2027-02-07T00:00:00+09:00')), 4900, '다음 날부터 정가');
  assert.equal(await Pay.order(db, 'free', 2027), null);
  assert.equal(await Pay.order(db, 'ny', 'x'), null);
});

test('결제: 금액이 다르면 토스에 승인 요청조차 안 함', async () => {
  const db = kv(), o = await Pay.order(db, 'ny', 2027), f = toss(true);
  assert.equal((await Pay.confirm(db, 'sk', { paymentKey: 'pk', orderId: o.id, amount: 100 }, f)).error, 'amount');
  assert.equal((await Pay.confirm(db, 'sk', { paymentKey: 'pk', orderId: 'fate-' + 'a'.repeat(20), amount: o.amount }, f)).error, 'no order');
  assert.equal((await Pay.confirm(db, 'sk', { orderId: o.id, amount: o.amount }, f)).status, 400);
  assert.equal(f.calls.length, 0);
});

test('결제: 승인 성공이면 열림, 같은 결제 재확인은 통과, 다른 결제키 재사용은 거절', async () => {
  const db = kv(), o = await Pay.order(db, 'ny', 2027), f = toss(true, { approvedAt: 'now' });
  const b = { paymentKey: 'pk1', orderId: o.id, amount: String(o.amount) };
  assert.deepEqual(await Pay.confirm(db, 'sk', b, f), { ok: true, product: 'ny', year: 2027 });
  assert.equal(f.calls[0].url, 'https://api.tosspayments.com/v1/payments/confirm');
  assert.equal(f.calls[0].o.headers.authorization, 'Basic ' + Buffer.from('sk:').toString('base64'));
  assert.deepEqual(JSON.parse(f.calls[0].o.body), { paymentKey: 'pk1', orderId: o.id, amount: o.amount });
  assert.ok((await Pay.confirm(db, 'sk', b, f)).ok);
  assert.equal(f.calls.length, 1, '두 번째는 토스 다시 안 부름');
  assert.equal((await Pay.confirm(db, 'sk', { ...b, paymentKey: 'pk2' }, f)).status, 409);
});

test('결제: 토스가 거절하면 안 열리고 주문은 그대로', async () => {
  const db = kv(), o = await Pay.order(db, 'ny', 2027);
  const x = await Pay.confirm(db, 'sk', { paymentKey: 'pk', orderId: o.id, amount: o.amount }, toss(false, { code: 'REJECT_CARD_PAYMENT', message: '한도초과' }));
  assert.equal(x.ok, undefined);
  assert.equal(x.code, 'REJECT_CARD_PAYMENT');
  assert.equal(JSON.parse(db.m.get('order:' + o.id)).status, 'ready');
});

test('주문번호로 다시 열기: 결제 완료 주문만', async () => {
  const Pay = require('./pay.js'), m = new Map(), kv = { get: async k => m.get(k) ?? null, put: async (k, v) => m.set(k, v) };
  const o = await Pay.order(kv, 'ny', 2027);
  assert.equal((await Pay.restore(kv, o.id)).status, 404);
  assert.equal((await Pay.restore(kv, 'nope')).status, 400);
  const fake = async () => ({ ok: true, json: async () => ({ approvedAt: 'x' }) });
  assert.ok((await Pay.confirm(kv, 's', { paymentKey: 'k', orderId: o.id, amount: o.amount }, fake)).ok);
  assert.deepEqual(await Pay.restore(kv, o.id), { ok: true, product: 'ny', year: 2027 });
});
