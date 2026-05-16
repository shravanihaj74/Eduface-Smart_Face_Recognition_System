import face_recognition
import cv2
import json
import sys
import numpy as np

image_path = sys.argv[1]

# Load image safely
img = cv2.imread(image_path)

if img is None:
    print(json.dumps({"error": "Image cannot be read"}))
    sys.exit()

# Convert to RGB
rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

# Resize (face_recognition works better on smaller images)
rgb = cv2.resize(rgb, (0, 0), fx=0.5, fy=0.5)

# Detect face encodings
encodings = face_recognition.face_encodings(rgb)

if len(encodings) == 0:
    print(json.dumps({"error": "No clear face detected. Please retake photo."}))
    sys.exit()

# Convert numpy array to Python list
enc = encodings[0].astype(float).tolist()

print(json.dumps({"encoding": enc}))
