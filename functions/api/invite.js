// Cloudflare Pages Function: /api/invite
//   GET  ?r=ID  → { count }  초대한 사람이 몇 명 들어왔는지 확인
//   POST {r}    → { count }  초대받은 사람이 결과를 봤다고 알림
// 필요한 설정: KV 네임스페이스를 INVITES 이름으로 이 Pages 프로젝트에 연결. 없으면 503(사이트는 공유만으로 여는 방식으로 돌아감)
// IP는 저장하지 않고, 비밀값 INVITE_SALT를 섞은 해시 앞 16자리만 중복 확인용으로 저장
import Invite from '../../invite.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function who(request, env) {
  const ip = request.headers.get('cf-connecting-ip') || '';
  if (!ip) return '';
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode((env.INVITE_SALT || 'myeong') + ip));
  return [...new Uint8Array(h)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestGet({ request, env }) {
  if (!env.INVITES) return json({ error: 'off' }, 503);
  const n = await Invite.count(env.INVITES, new URL(request.url).searchParams.get('r'), await who(request, env));
  return n === null ? json({ error: 'bad id' }, 400) : json({ count: n, need: Invite.NEED });
}

export async function onRequestPost({ request, env }) {
  if (!env.INVITES) return json({ error: 'off' }, 503);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  const n = await Invite.record(env.INVITES, b && b.r, await who(request, env));
  return n === null ? json({ error: 'bad id' }, 400) : json({ count: n });
}
