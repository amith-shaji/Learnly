import base64
import numpy as np
from flask import Flask, request, jsonify
from pyngrok import ngrok
from PIL import Image
from fer import FER
import cv2
from flask_cors import CORS
from facenet_pytorch import MTCNN


detector = FER(mtcnn=True)


app = Flask(__name__)
CORS(app)
public_url = ngrok.connect(5000)
print(f"Public URL: {public_url}")

@app.route('/')
def home():
    return "Welcome to the Emotion Recognition API! Use the /detect_emotion endpoint to upload an image."

@app.route('/detect_emotion', methods=['POST'])
def detect_emotion():
    if 'image' not in request.files:
        print("No image found in the request.")
        return jsonify({'error': 'No image provided'}), 400

    image_file = request.files['image']
    print("Image received:", image_file)

    try:
        image = Image.open(image_file)

        img = np.array(image)
        img = cv2.cvtColor(img, cv2.COLOR_RGB2BGR)
        img = cv2.normalize(img, None, alpha=0, beta=255, norm_type=cv2.NORM_MINMAX)
        kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])
        img = cv2.filter2D(img, -1, kernel)
        result = detector.detect_emotions(img)
        if not result:
            print("No face detected in the image.")
            return jsonify({'error': 'No face detected'}), 400

        top_emotion, score = detector.top_emotion(img)
        return jsonify({'emotion': top_emotion, 'score': score})
    except Exception as e:
        print("Error processing the image:", e)
        return jsonify({'error': 'Error detecting emotion', 'details': str(e)}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5003)
