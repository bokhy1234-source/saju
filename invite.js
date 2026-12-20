// 초대 보상: 친구가 내 링크(?r=내ID)로 들어와 결과를 보면 1명으로 셈.
// 같은 사람(같은 IP 해시)은 한 번만, 초대한 본인 IP는 세지 않음. 저장소는 Cloudflare KV(get/put).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Invite = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const ID = /^[a-z0-9]{12,32}$/, MAX = 200, NEED = 1;
  const valid = r => typeof r === 'string' && ID.test(r);
  const read = async (kv, key) => { try { return JSON.parse((await kv.get(key)) || '[]'); } catch (x) { return []; } };

  // 초대한 사람이 자기 숫자를 볼 때: 처음 본 IP를 '본인'으로 기억해 둠(본인 방문은 안 셈)
  async function count(kv, r, who) {
    if (!valid(r)) return null;
    if (who && !(await kv.get('own:' + r))) await kv.put('own:' + r, who);
    return (await read(kv, 'inv:' + r)).length;
  }
  // 초대받은 사람이 결과를 봤을 때
  async function record(kv, r, who) {
    if (!valid(r) || !who) return null;
    const list = await read(kv, 'inv:' + r);
    if (who !== (await kv.get('own:' + r)) && !list.includes(who) && list.length < MAX) {
      list.push(who);
      await kv.put('inv:' + r, JSON.stringify(list));
    }
    return list.length;
  }
  // 브라우저: 기기마다 한 번 만드는 무작위 ID(개인정보 아님)
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => (b % 36).toString(36)).join('');
  return { valid, count, record, newId, NEED };
});
