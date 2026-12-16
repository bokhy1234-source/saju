# 사주 엔진

생년월일시와 출생지로 사주팔자를 계산하고(입춘·절입 기준, 진태양시·한국 서머타임 보정), 과거 검증 문장과 시주 역추적을 제공합니다.

- 화면: `index.html` (정적 페이지, 계산은 브라우저에서 실행)
- 엔진: `engine.js` (계산), `reading.js` (해석: 십신·신강약·억부용신, 대운·세운·월운), `bigfive.js` (성격검사 10문항), `tarot.js` (메이저 22장) / 테스트: `npm install && npm test`
- `vendor/lunar.js`: [lunar-javascript](https://github.com/6tail/lunar-javascript) (MIT)
- `data/kr.json`: 국내 시·군·구 중심 경도 ([korea-sigungu-geocoding](https://github.com/sh5080/korea-sigungu-geocoding), MIT)
- `data/world.json`: 해외 도시 인구 1.5만 이상 ([GeoNames](https://www.geonames.org/), CC BY 4.0, all-the-cities 경유) + 시간대(tz-lookup, CC0)
- 데이터 다시 만들기: `npm install && npm run build:cities`
