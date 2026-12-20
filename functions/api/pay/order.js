// Cloudflare Pages Function: /api/pay/order
//   POST {product:'ny', year} → { orderId, amount, orderName, clientKey }  결제창을 띄우기 전에 주문을 KV에 적어 둠
// 필요한 설정: KV INVITES(키 앞에 order:), 환경변수 TOSS_CLIENT_KEY, 비밀값 TOSS_SECRET_KEY. 하나라도 없으면 503(결제 준비 중)
import Pay from '../../../pay.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if (!env.INVITES || !env.TOSS_CLIENT_KEY || !env.TOSS_SECRET_KEY) return json({ error: 'off' }, 503);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  const o = await Pay.order(env.INVITES, b && b.product, b && b.year);
  if (!o) return json({ error: 'bad request' }, 400);
  return json({ orderId: o.id, amount: o.amount, orderName: o.name, clientKey: env.TOSS_CLIENT_KEY });
}
