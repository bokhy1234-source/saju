const test = require('node:test');
const assert = require('node:assert');
const Invite = require('./invite');
const kv = () => { const m = new Map(); return { get: async k => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); } }; };

test('초대: 다른 사람만, 한 번씩만 센다', async () => {
  const db = kv(), r = 'abcdefghijkl0123';
  assert.equal(await Invite.count(db, r, 'owner'), 0);
  assert.equal(await Invite.record(db, r, 'owner'), 0, '본인 방문은 안 셈');
  assert.equal(await Invite.record(db, r, 'f1'), 1);
  assert.equal(await Invite.record(db, r, 'f1'), 1, '같은 친구 중복 안 셈');
  assert.equal(await Invite.record(db, r, 'f2'), 2);
  assert.equal(await Invite.count(db, r, 'someone-else'), 2, '본인 기록은 처음 확인한 IP로 고정');
  assert.equal(await Invite.record(db, 'BAD!', 'f3'), null);
  assert.equal(await Invite.record(db, r, ''), null);
});

test('초대: 기기 ID는 형식에 맞는 무작위 값', () => {
  const a = Invite.newId(), b = Invite.newId();
  assert.ok(Invite.valid(a) && Invite.valid(b) && a !== b);
  assert.ok(!Invite.valid('short') && !Invite.valid(null) && !Invite.valid('<script>alert(1)</script>'));
});
