import torch
import numpy as np
from flask import Flask, request, jsonify
from PIL import Image
from ultralytics import YOLO

app = Flask(__name__)
model = YOLO('yolov8m.pt')

@app.route('/detect', methods=['POST'])
def detect_objects():
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400

    image_file = request.files['image']
    image = Image.open(image_file).convert("RGB")
    img = np.array(image)
    results = model(img, conf=0.3, iou=0.5)

    detected_objects = []
    for box in results[0].boxes:
        detected_objects.append({
            "name": model.names[int(box.cls)],  
            "confidence": float(box.conf),
            "description": "",
            "funFacts": []
        })

    return jsonify({'objects': detected_objects})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
