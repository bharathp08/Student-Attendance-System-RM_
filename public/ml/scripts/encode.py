import face_recognition
import os
import pickle

data_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'Data'))
encodings = {}

for person in os.listdir(data_dir):
    person_dir = os.path.join(data_dir, person)
    if not os.path.isdir(person_dir):
        continue
    encodings[person] = []
    for img_file in os.listdir(person_dir):
        img_path = os.path.join(person_dir, img_file)
        image = face_recognition.load_image_file(img_path)
        face_bounding_boxes = face_recognition.face_locations(image)
        if len(face_bounding_boxes) == 1:
            face_enc = face_recognition.face_encodings(image)[0]
            encodings[person].append(face_enc)
        else:
            print(f"Image {img_path} not suitable for training: {'No face found' if len(face_bounding_boxes)==0 else 'Multiple faces found'}.")

# Save encodings for later use
models_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'models'))
os.makedirs(models_dir, exist_ok=True)
with open(os.path.join(models_dir, 'encodings.pkl'), 'wb') as f:
    pickle.dump(encodings, f)

print("Face encodings generated and saved.")
