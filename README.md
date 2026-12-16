# 사주 엔진

생년월일시와 출생지로 사주팔자를 계산하고(입춘·절입 기준, 진태양시·한국 서머타임 보정), 과거 검증 문장과 시주 역추적을 제공합니다.

- 화면: `index.html` (정적 페이지, 계산은 브라우저에서 실행)
- `engine.js` 만세력 계산 · `reading.js` 사주풀이·오늘의 운세·궁합 · `face.js` 관상 · `bigfive.js` 성격검사 · `tarot.js` 타로 (메이저 22장)
- 테스트: `npm install && npm test`
- `vendor/lunar.js`: [lunar-javascript](https://github.com/6tail/lunar-javascript) (MIT)
- `data/kr.json`: 국내 시·군·구 중심 경도 ([korea-sigungu-geocoding](https://github.com/sh5080/korea-sigungu-geocoding), MIT)
- `data/world.json`: 해외 도시 인구 1.5만 이상 ([GeoNames](https://www.geonames.org/), CC BY 4.0, all-the-cities 경유) + 시간대(tz-lookup, CC0)
- 데이터 다시 만들기: `npm install && npm run build:cities`
- `vendor/mediapipe/`: 얼굴 랜드마크 분석 [MediaPipe Tasks Vision](https://github.com/google-ai-edge/mediapipe) (Apache-2.0, LICENSE·NOTICE 포함). 관상 탭에서 사진을 고를 때만 불러옴
- `test/canonical-face.json`: MediaPipe 표준 얼굴 모델 좌표(Apache-2.0), 관상 기준값과 테스트에 사용
