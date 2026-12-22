// Cloudflare Pages Function: /api/pay/restore?id=fate-…  → { ok, product, year }  결제한 주문번호로 신년운세 다시 열기
import Pay from '../../../pay.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestGet({ request, env }) {
  if (!env.INVITES) return json({ error: 'off' }, 503);
  const x = await Pay.restore(env.INVITES, new URL(request.url).searchParams.get('id'));
  return x.ok ? json(x) : json({ error: x.error }, x.status);
}
