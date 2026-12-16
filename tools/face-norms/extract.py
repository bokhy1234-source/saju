# 얼굴 데이터셋 → MediaPipe 랜드마크(JSON lines). 이미지 자체는 저장하지 않음
import sys, json, glob, os, math
import mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions

root, model, out = sys.argv[1], sys.argv[2], sys.argv[3]
opts = vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=model), num_faces=1,
                                    output_facial_transformation_matrixes=True)
lmk = vision.FaceLandmarker.create_from_options(opts)
files = sorted(glob.glob(os.path.join(root, '*/*/*.png')) + glob.glob(os.path.join(root, '*/*/*.jpg')))
n = ok = 0
with open(out, 'w') as f:
    for p in files:
        n += 1
        try:
            img = mp.Image.create_from_file(p)
        except Exception:
            continue
        r = lmk.detect(img)
        if not r.face_landmarks:
            continue
        m = r.facial_transformation_matrixes[0]
        yaw = math.degrees(math.atan2(-m[2][0], math.hypot(m[2][1], m[2][2])))
        pitch = math.degrees(math.atan2(m[2][1], m[2][2]))
        grp = p.split(os.sep)[-2]
        f.write(json.dumps({'g': grp, 'w': img.width, 'h': img.height, 'yaw': round(yaw, 1), 'pitch': round(pitch, 1),
                            'lm': [[round(q.x, 5), round(q.y, 5)] for q in r.face_landmarks[0]]}) + '\n')
        ok += 1
        if n % 1000 == 0:
            print(n, ok, flush=True)
print('done', n, ok)
