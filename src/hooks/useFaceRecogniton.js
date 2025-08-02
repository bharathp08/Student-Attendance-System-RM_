// src/hooks/useFaceRecognition.js
import * as faceapi from 'face-api.js';
import { useEffect, useState } from 'react';

// Helper to load face-api.js models ONCE
export function useFaceApiModels() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = '/models'; // Place models/ in public/ or update this path
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL)
      ]);
      setReady(true);
    };
    loadModels();
  }, []);

  return ready;
}
