// Cloudflare Pages Function: /api/pay/confirm
//   POST {paymentKey, orderId, amount} → { ok, product, year }  결제창에서 돌아온 값을 주문과 맞춰 보고 토스에 승인 요청
// 시크릿 키(TOSS_SECRET_KEY)는 여기 서버에서만 씀. 브라우저로 절대 보내지 않음
import Pay from '../../../pay.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if (!env.INVITES || !env.TOSS_SECRET_KEY) return json({ error: 'off' }, 503);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  const x = await Pay.confirm(env.INVITES, env.TOSS_SECRET_KEY, b);
  return x.ok ? json(x) : json({ error: x.error, code: x.code }, x.status);
}
