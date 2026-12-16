# 관상 기준값 만들기

`face.js`의 기준값 `N`은 실제 얼굴 사진에서 잰 분위수(10·25·50·75·90%)입니다.

- 데이터: [ssyjgs1/Northeast-Asian-Age-Gender-Classifier](https://github.com/ssyjgs1/Northeast-Asian-Age-Gender-Classifier)의 `dataset/` (동북아시아인 20~40대 남녀 얼굴 11,291장)
- 사진은 이 저장소에 넣지 않았고, 통계값만 씁니다.
- 랜드마크를 찾은 11,277장 중 정면(좌우 12°, 상하 15° 이내)이면서 입을 다문 4,961장을 썼습니다.

```bash
python -m venv env && env/bin/pip install mediapipe   # 리눅스는 libegl1 필요
env/bin/python extract.py <dataset 폴더> ../../vendor/mediapipe/face_landmarker.task lm.jsonl
node stats.js lm.jsonl norms.json
```

예전 기준(MediaPipe 표준 얼굴 모델 1개)은 실제 사람보다 중정이 짧아서, 거의 모든 사람이 "중년형"으로 나왔습니다.
지금 기준으로 4,961장을 다시 읽으면 결과가 이렇게 나뉩니다.

| 운의 시기 | 비율 |
|---|---|
| 중년형 | 34% |
| 초년형 | 29% |
| 말년형 | 31% |
| 고른형 | 6% |

한 줄 요약은 1,107가지로 갈립니다.
