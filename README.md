# 사주 엔진

사이트: https://fatetok.com (옛 주소 saju-eqf.pages.dev는 functions/_middleware.js가 새 주소로 넘김)

생년월일시와 출생지로 사주팔자를 계산하고(입춘·절입 기준, 진태양시·한국 서머타임 보정), 과거 검증 문장과 시주 역추적을 제공합니다.

- 화면: `index.html` (정적 페이지, 계산은 브라우저에서 실행)
- 다국어 궁합·최애궁합: `en.html` + `world.js` (한국어·English·日本語·中文·हिन्दी, `?lang=ko|en|ja|zh|hi&mode=love|kpop&with=YYYYMMDD`)
- 신년운세 그림: `img/year/<연도>.jpg` 가 있으면 신년운세 탭 맨 위에 표시
- 궁합 타로 카드: `img/cards/L01~L15`(연애: 합·충·채움 코드 × 70점 기준, 90점↑ L15), `W01~W15`(업무: 상대 십신 그룹 × 상사·동료·후배). 이름·뜻은 `reading.js`의 `LOVE_CARDS`/`WORK_CARDS`, 1080×1920 합성은 `index.html`의 `tarotCard()`
- 친구 초대 보상: `functions/api/invite.js` + `invite.js`. Cloudflare에서 KV 네임스페이스를 만들어 Pages 프로젝트에 **INVITES** 이름으로 연결하고, 비밀값 `INVITE_SALT`(아무 긴 문자열)를 넣으면 켜짐. 연결 전에는 공유만으로 신년운세가 열림
- 방문 측정: `functions/api/stat.js` + `stat.js`. 같은 KV(INVITES)를 쓰고, 비밀값 `STAT_KEY`(통계 보는 암호)를 넣으면 켜짐. `/stats.html`에서 암호를 넣고 봄. 인스타·카톡·네이버·페북·틱톡 앱에서 들어온 건 앱 이름표로 자동 구분(링크 꼬리표 불필요). 통계는 사이트 맨 아래 "관리자"
- 궁합 링크: `/?k=love|work&with=YYYYMMDDF` — 받은 사람이 자기 생일만 넣으면 결과. 링크에 보낸 사람 생일·성별이 들어감
- 오늘의 운세 비교 링크: `/?vs=YYYYMMDD-총점-분야5개` — 받은 사람이 생일을 넣으면 그날 점수를 나란히 비교. 생일은 안 들어가고 7일 동안 유효
- `pastlife.js` 전생인연: 나와 반려동물의 십신(관계 10 × 역할 4 × 이야기 2)·일지 합충(인연 깊이). 볼 때마다 다음 전생으로 넘어가고, 번호는 이 기기에 기억. 사진은 기기 안에서 카드에만 넣음
- `daily.js` 오늘의 운세(총운 점수·분야 5개·시간대·행운·미션·7일 흐름) · `vary.js` 문장 다양화(문장 칸마다 30가지 이상 조합, 같은 사람은 같은 문장) · `engine.js` 만세력 계산 · `reading.js` 사주풀이·신년운세·오늘의 운세·궁합·업무궁합(상사·동료·후배)·근거(why) · `face.js` 관상 · `bigfive.js` 성격검사(IPIP 150문항 중 매번 40문항 · 1~5점 · 5요인·세부성향 30·16유형) · `places.js` 출생지 검색("서울특별시 강남구"·"강남"·"분당" 모두) · `tarot.js` 타로 (78장) · `hook.js` 밀당 문장(결과마다 144가지)·분석 중 용어 카드
- 테스트: `npm install && npm test`
- `vendor/lunar.js`: [lunar-javascript](https://github.com/6tail/lunar-javascript) (MIT)
- `data/kr.json`: 국내 시·군·구 중심 경도 ([korea-sigungu-geocoding](https://github.com/sh5080/korea-sigungu-geocoding), MIT)
- `data/world.json`: 해외 도시 인구 1.5만 이상 ([GeoNames](https://www.geonames.org/), CC BY 4.0, all-the-cities 경유) + 시간대(tz-lookup, CC0)
- 데이터 다시 만들기: `npm install && npm run build:cities`
- `vendor/mediapipe/`: 얼굴 랜드마크 분석 [MediaPipe Tasks Vision](https://github.com/google-ai-edge/mediapipe) (Apache-2.0, LICENSE·NOTICE 포함). 관상 탭에서 사진을 고를 때만 불러옴
- `test/canonical-face.json`: MediaPipe 표준 얼굴 모델 좌표(Apache-2.0), 테스트에 사용
- 관상 기준값: 실제 동북아시아인 얼굴 4,961장에서 잰 분위수 (`tools/face-norms/README.md`)
- `img/tarot/`: 라이더-웨이트-스미스 타로(1909, 그림 Pamela Colman Smith, 퍼블릭 도메인) 스캔, [tarot-json](https://github.com/metabismuth/tarot-json)(MIT)에서 축소
