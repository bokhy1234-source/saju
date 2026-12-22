const test = require('node:test');
const assert = require('node:assert');
const Stat = require('./stat');
const kv = () => { const m = new Map(); return { get: async k => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); } }; };

test('측정: 검사·합계·날짜', async () => {
  assert.equal(Stat.clean({ src: 'ig', ev: ['<script>'] }), null);
  assert.equal(Stat.clean({ src: 'IG!', ev: [] }), null);
  assert.equal(Stat.clean({ src: 'ig', ev: Array(41).fill('a') }), null);
  const db = kv(), d = Stat.day(Date.UTC(2026, 11, 31, 16)); // UTC 16시 = 한국 1월 1일 1시
  assert.equal(d, '2027-01-01');
  await Stat.add(db, d, Stat.clean({ src: 'ig', ev: ['tab_family', 'tab_family', 'share_family'], first: true }));
  await Stat.add(db, d, Stat.clean({ src: 'kakao', ev: ['tab_family'], first: true }));
  const c = await Stat.add(db, d, Stat.clean({ src: 'kakao', ev: ['pay_buy'] }));
  assert.deepEqual(c, { visit: 2, src_ig: 1, tab_family: 2, share_family: 1, src_kakao: 1, pay_buy: 1 });
  const r = await Stat.read(db, Date.UTC(2027, 0, 1, 3), 2);
  assert.equal(r[0].date, '2027-01-01'); assert.equal(r[0].c.visit, 2); assert.deepEqual(r[1].c, {});
});

test('측정: 유입 경로', () => {
  const S = Stat.source, me = 'saju-eqf.pages.dev';
  assert.equal(S('?utm_source=IG', '', me), 'ig');
  assert.equal(S('?r=abcdefghijkl', 'https://l.instagram.com/', me), 'friend');
  assert.equal(S('', 'https://l.instagram.com/', me), 'ig');
  assert.equal(S('', 'https://talk.kakao.com/', me), 'kakao');
  assert.equal(S('', '', me), 'direct');
  assert.equal(S('', `https://${me}/legal.html`, me), 'direct');
  assert.equal(S('', 'https://t.co/x', me), 'x');
  assert.equal(S('', 'https://example.com/', me), 'other');
  assert.equal(S('', '', me, 'Mozilla/5.0 (iPhone) Instagram 300.0'), 'ig');
  assert.equal(S('', '', me, 'Mozilla/5.0 KAKAOTALK 10.4'), 'kakao');
  assert.equal(S('?r=abcdefghijkl', '', me, 'KAKAOTALK'), 'friend');
  assert.equal(S('?vs=20261223-72-60-55-80-70-65', '', me, 'KAKAOTALK'), 'friend');
});
