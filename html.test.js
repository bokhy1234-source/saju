const test = require('node:test'), assert = require('node:assert'), fs = require('fs');
test('HTML 안에 같은 id가 두 번 나오지 않음 (겹치면 다른 메뉴 결과가 엉뚱한 곳에 그려짐)', () => {
  for (const f of fs.readdirSync(__dirname).filter(f => f.endsWith('.html'))) {
    const ids = [...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"$]+)"/g)].map(m => m[1]);
    assert.deepEqual(ids.filter((x, i) => ids.indexOf(x) !== i), [], f);
  }
});
