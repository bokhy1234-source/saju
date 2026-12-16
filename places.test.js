const test = require('node:test');
const assert = require('node:assert');
const P = require('./places');
const KR = require('./data/kr.json').map(([name, lon]) => ({ name, lon }));
const first = q => (P.match(KR, q)[0] || {}).name;

test('출생지: 사람마다 다르게 쳐도 찾음', () => {
  for (const q of ['서울특별시 강남구', '서울시 강남구', '서울 강남', '강남구', '강남', '서울강남구']) assert.strictEqual(first(q), '서울 강남구', q);
  assert.strictEqual(first('서울 노원구'), '서울 노원구');
  assert.strictEqual(first('부산광역시 해운대구'), '부산 해운대구');
  assert.strictEqual(first('경기도 성남시 분당구'), '경기 성남시 분당구');
  assert.strictEqual(first('분당'), '경기 성남시 분당구');
  assert.strictEqual(first('경상남도 김해시'), '경남 김해시');
  assert.strictEqual(first('제주도 서귀포'), '제주 서귀포시');
  assert.strictEqual(P.match(KR, '서울').length, 25);
  assert.strictEqual(first('서울 중구'), '서울 중구');
});
