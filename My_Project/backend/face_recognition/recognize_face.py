import sys
import json
import cv2
import face_recognition
import numpy as np

# ----------------------------------------
# READ ARGS FROM NODE
# ----------------------------------------
if len(sys.argv) < 2:
    print(json.dumps({"error": "No image path passed"}))
    sys.exit()

image_path = sys.argv[1]

# Load student encodings from stdin
students = json.loads(sys.stdin.read())

# ----------------------------------------
# STEP 1: LOAD THE SAVED IMAGE FROM /temp
# ----------------------------------------
img = cv2.imread(image_path)

if img is None:
    print(json.dumps({"error": "Image could not be read"}))
    sys.exit()

rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

# ----------------------------------------
# STEP 2: DETECT FACE + ENCODINGS
# ----------------------------------------
faces = face_recognition.face_locations(rgb)
encodings = face_recognition.face_encodings(rgb, faces)

if len(encodings) == 0:
    print(json.dumps({"error": "No face detected"}))
    sys.exit()

live_encoding = encodings[0]

# ----------------------------------------
# STEP 3: MATCH WITH MONGODB ENCODINGS
# ----------------------------------------
for stu in students:
    db_encoding = np.array(stu["encoding"])

    match = face_recognition.compare_faces([db_encoding], live_encoding)[0]

    if match:
        print(json.dumps({ "rollNo": stu["rollNo"] }))
        sys.exit()

# ----------------------------------------
# NO MATCH
# ----------------------------------------
print(json.dumps({ "rollNo": "Unknown" }))

