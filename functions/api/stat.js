// Cloudflare Pages Function: /api/stat
//   POST {src, ev:[...]} → 204  방문 1번에 한 번 보내는 행동 목록을 오늘 합계에 더함
//   GET  ?days=14 + 헤더 x-stat-key  → { days:[{date, c}] }  stats.html에서 봄
// 필요한 설정: KV는 초대 보상과 같은 INVITES를 같이 씀(키 앞에 stat:), 비밀값 STAT_KEY(통계 보는 암호). 없으면 503
import Stat from '../../stat.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if (!env.INVITES) return json({ error: 'off' }, 503);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  const x = Stat.clean(b);
  if (!x) return json({ error: 'bad request' }, 400);
  await Stat.add(env.INVITES, Stat.day(Date.now()), x);
  return new Response(null, { status: 204 });
}

export async function onRequestGet({ request, env }) {
  if (!env.INVITES || !env.STAT_KEY) return json({ error: 'off' }, 503);
  if (request.headers.get('x-stat-key') !== env.STAT_KEY) return json({ error: 'key' }, 401);
  const n = Math.min(60, Math.max(1, parseInt(new URL(request.url).searchParams.get('days'), 10) || 14));
  return json({ days: await Stat.read(env.INVITES, Date.now(), n) });
}
