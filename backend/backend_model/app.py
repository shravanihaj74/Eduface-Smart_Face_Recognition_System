from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import numpy as np
import cv2
import base64
import io
from PIL import Image
from datetime import datetime
import pickle
import json

# ---------------- CONFIG ----------------
from config import MONGO_URI, DB_NAME

app = Flask(__name__)
CORS(app)

# ---------------- MONGO SETUP ----------------
client = MongoClient(MONGO_URI)
db = client[DB_NAME]
students_col = db["students"]
attendance_col = db["attendance"]

# ---------------- LOAD SVC MODEL ----------------
with open("model.pkl", "rb") as f:
    clf = pickle.load(f)

with open("labels.json", "r") as f:
    labels = json.load(f)

print("✅ SVC Model Loaded Successfully")


# ---------------- FACE EMBEDDING FUNCTION ----------------
face_detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")

def get_embedding(img):
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    faces = face_detector.detectMultiScale(gray, 1.2, 5)

    if len(faces) == 0:
        return None

    x, y, w, h = faces[0]
    face = gray[y:y+h, x:x+w]
    face = cv2.resize(face, (64, 64))
    face = face.flatten() / 255.0

    return face


# ---------------- HELPER: BASE64 TO CV2 IMAGE ----------------
def decode_base64_image(b64_string):
    img_bytes = base64.b64decode(b64_string.split(",")[1])
    pil_img = Image.open(io.BytesIO(img_bytes))
    return cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)


# ---------------- API: HEALTH CHECK ----------------
@app.route("/api/health", methods=["GET"])
def health():
    return {"status": "backend running"}


# ---------------- API: REGISTER STUDENT ----------------

@app.route("/api/register/student", methods=["POST"])
def register_student():
    import base64, io
    from PIL import Image

    data = request.get_json()

    required = ["studentId", "name", "email", "course", "semester", "division", "image"]
    for r in required:
        if r not in data:
            return {"success": False, "error": f"{r} missing"}, 400

    # Decode base64 image
    try:
        img_data = base64.b64decode(data["image"].split(",")[1])
        Image.open(io.BytesIO(img_data))  # Just to validate image
    except:
        return {"success": False, "error": "Invalid image data"}, 400

    # Store in MongoDB
    student_doc = {
        "student_id": data["studentId"],
        "name": data["name"],
        "email": data["email"],
        "course": data["course"],
        "semester": data["semester"],
        "division": data["division"],
        "image": data["image"],   # <-- storing base64 photo here
        "created_at": datetime.utcnow()
    }

    students_col.insert_one(student_doc)

    return {"success": True, "message": "Saved student + photo"}


# @app.route("/api/register/student", methods=["POST"])
# def register_student():
#     data = request.get_json()

#     required_fields = [
#         "studentId", "name", "email", "course",
#         "semester", "division", "image"
#     ]

#     # Validate input
#     for field in required_fields:
#         if field not in data:
#             return jsonify({
#                 "success": False,
#                 "error": f"Missing field: {field}"
#             }), 400

#     # --------------------------------------
#     # Decode Base64 image sent by frontend
#     # --------------------------------------
#     try:
#         base64_img = data["image"]
#         img_bytes = base64.b64decode(base64_img.split(",")[1])
#         pil_img = Image.open(io.BytesIO(img_bytes))
#         cv_img = cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)
#     except Exception as e:
#         return jsonify({"success": False, "error": "Invalid image"}), 400

#     # --------------------------------------
#     # Get face embedding using your function
#     # --------------------------------------
#     emb = get_embedding(cv_img)
#     if emb is None:
#         return jsonify({
#             "success": False,
#             "error": "No face detected. Please capture a clear image."
#         }), 400

#     # --------------------------------------
#     # Store student + photo + embedding in MongoDB
#     # --------------------------------------
#     student_doc = {
#         "student_id": data["studentId"],
#         "name": data["name"],
#         "email": data["email"],
#         "course": data["course"],
#         "semester": data["semester"],
#         "division": data["division"],
#         "image": base64_img,        # store original captured image
#         "embedding": emb.tolist(),  # numeric vector for face match
#         "created_at": datetime.utcnow()
#     }

#     students_col.update_one(
#         {"student_id": data["studentId"]},
#         {"$set": student_doc},
#         upsert=True
#     )

#     return jsonify({
#         "success": True,
#         "message": "Student registered and photo saved!"
#     }), 201

# ---------------- API: MARK ATTENDANCE ----------------
@app.route("/api/attendance/mark", methods=["POST"])
def mark_attendance():
    data = request.get_json()

    if "image" not in data:
        return {"success": False, "error": "Image missing"}, 400

    # Decode base64 → cv2 img
    img = decode_base64_image(data["image"])

    # Get embedding
    emb = get_embedding(img)
    if emb is None:
        return {"success": False, "error": "No face detected"}, 400

    # Run prediction using your SVC model
    predicted_label = clf.predict([emb])[0]
    confidence = float(clf.predict_proba([emb]).max())

    # Threshold for unknown face
    if confidence < 0.60:
        return {
            "success": True,
            "recognized": None,
            "message": "Unknown face",
            "confidence": confidence
        }

    # Save attendance
    attendance_col.insert_one({
        "student_id": predicted_label,
        "timestamp": datetime.utcnow(),
        "status": "present"
    })

    return {
        "success": True,
        "recognized_student": predicted_label,
        "confidence": confidence
    }


# ---------------- API: GET ATTENDANCE LIST ----------------
@app.route("/api/attendance/list", methods=["GET"])
def attendance_list():
    records = []
    for doc in attendance_col.find().sort("timestamp", -1):
        doc["_id"] = str(doc["_id"])
        records.append(doc)

    return {"success": True, "attendance": records}


# ---------------- RUN SERVER ----------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
