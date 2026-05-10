# import face_recognition
# import sys
# import os
# import json

# best_match = None
# live_image_path = sys.argv[1]
# known_faces_dir = sys.argv[2]

# live_img = face_recognition.load_image_file(live_image_path)
# live_encodings = face_recognition.face_encodings(live_img)

# if len(live_encodings) == 0:
#     print(json.dumps({"error": "No face detected"}))
#     sys.exit()

# live_encoding = live_encodings[0]

# for file in os.listdir(known_faces_dir):
#     if file.endswith(".jpg"):
#         roll_no = file.replace(".jpg", "")
#         known_img = face_recognition.load_image_file(
#             os.path.join(known_faces_dir, file)
#         )
#         known_enc = face_recognition.face_encodings(known_img)

#         if len(known_enc) == 0:
#             continue

#         match = face_recognition.compare_faces(
#             [known_enc[0]],
#             live_encoding,
#             tolerance=0.6
#         )

#         if match[0]:
#             print(json.dumps({ "rollNo": roll_no }))
#             sys.exit()
# if best_match:
#     print(json.dumps({ "rollNo": "best_match" }))
# else:
#     print(json.dumps({ "rollNo": "Unknown" }))

import face_recognition
import sys
import os
import json

live_image_path = sys.argv[1]
known_faces_dir = sys.argv[2]

live_img = face_recognition.load_image_file(live_image_path)
live_encodings = face_recognition.face_encodings(live_img)

if len(live_encodings) == 0:
    print(json.dumps({"rollNo": "Unknown"}))
    sys.exit()

live_encoding = live_encodings[0]

best_match = None
min_distance = 0.6   # threshold

for file in os.listdir(known_faces_dir):
    if not file.endswith(".jpg"):
        continue

    roll_no = file.replace(".jpg", "")
    known_img = face_recognition.load_image_file(
        os.path.join(known_faces_dir, file)
    )
    known_encodings = face_recognition.face_encodings(known_img)

    if len(known_encodings) == 0:
        continue

    distance = face_recognition.face_distance(
        [known_encodings[0]],
        live_encoding
    )[0]

    if distance < min_distance:
        min_distance = distance
        best_match = roll_no

if best_match:
    print(json.dumps({ "rollNo": best_match }))
else:
    print(json.dumps({ "rollNo": "Unknown" }))
