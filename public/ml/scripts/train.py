import face_recognition
import pickle
from sklearn import svm
import os
import sys

# Load the encodings that were saved earlier
with open('public/ml/models/encodings.pkl', 'rb') as f:
    encodings = pickle.load(f)

X = []
y = []

for person, person_encodings in encodings.items():
    for encoding in person_encodings:
        X.append(encoding)
        y.append(person)

# Ensure there are at least two classes
if len(set(y)) < 2:
    print("Error: You need at least two people/classes with valid images to train the SVM classifier.")
    print("Please add images for at least one more person (in a separate folder) and rerun the encoding and training scripts.")
    sys.exit(1)

clf = svm.SVC(gamma='scale', probability=True)
clf.fit(X, y)

# Save the trained classifier for future use
with open('public/ml/models/classifier.pkl', 'wb') as f:
    pickle.dump(clf, f)

print("Classifier generated and saved.")
