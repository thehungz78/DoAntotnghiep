import cv2
import numpy as np
import tensorflow as tf
from mtcnn import MTCNN
from concurrent.futures import ThreadPoolExecutor

# Load model - Đảm bảo đường dẫn này đúng trong folder deepfake-detection-master
model = tf.keras.models.load_model('model/xception_5o.h5')

# Cấu hình các thông số kỹ thuật
IMAGE_SIZE = (224, 224) # Lưu ý: Nếu kết quả không chính xác, hãy thử đổi thành (299, 299)
MAX_SEQ_LENGTH = 20 
BATCH_SIZE = 32  
FRAME_SAMPLE_RATE = 10  

# Khởi tạo detector khuôn mặt (Dùng chung một instance để tiết kiệm tài nguyên)
detector = MTCNN()

def extract_frames_from_video(video_path, sample_rate=FRAME_SAMPLE_RATE):
    frames = []
    vidcap = cv2.VideoCapture(video_path)
    success, image = vidcap.read()
    count = 0
    while success:
        if count % sample_rate == 0:
            frames.append(image)
        success, image = vidcap.read()
        count += 1
    vidcap.release() # Giải phóng file video sau khi đọc xong
    return frames

def detect_and_crop_faces(frame):
    faces = []
    try:
        detections = detector.detect_faces(frame)
        for detection in detections:
            # Chỉ lấy các khuôn mặt có độ tin cậy cao
            if detection['confidence'] > 0.9:
                x, y, width, height = detection['box']
                # Đảm bảo tọa độ không bị âm
                x, y = max(0, x), max(0, y)
                face = frame[y:y+height, x:x+width]
                if face.size > 0:
                    face = cv2.resize(face, IMAGE_SIZE)
                    faces.append(face)
    except Exception as e:
        print(f"Lỗi khi detect mặt: {e}")
    return faces

def preprocess_faces(faces):
    face_features = np.zeros((len(faces), *IMAGE_SIZE, 3))
    for i, face in enumerate(faces):
        # Sử dụng hàm preprocess chuẩn của Xception
        face_features[i] = tf.keras.applications.xception.preprocess_input(face)
    return face_features

def detect_faces_parallel(frames):
    # Chạy nhận diện khuôn mặt đa luồng để tăng tốc độ xử lý video
    with ThreadPoolExecutor(max_workers=4) as executor:
        results = executor.map(detect_and_crop_faces, frames)
    
    all_faces = []
    for faces in results:
        all_faces.extend(faces)
    return all_faces

def predict_fake_real(video_path):
    """Xử lý phân tích Video"""
    frames = extract_frames_from_video(video_path)
    all_faces = detect_faces_parallel(frames)
    
    if not all_faces:
        return None, None

    # Giới hạn số lượng frame phân tích để đảm bảo tốc độ
    all_faces = all_faces[:MAX_SEQ_LENGTH]
    preprocessed_faces = preprocess_faces(all_faces)

    # Dự đoán theo Batch để tối ưu hiệu suất GPU/CPU
    predictions = model.predict(np.array(preprocessed_faces), batch_size=BATCH_SIZE)

    avg_prediction = float(np.mean(predictions))
    label = 'FAKE' if avg_prediction >= 0.5 else 'REAL'
    return label, avg_prediction

def predict_from_image(image_path):
    """Xử lý phân tích Ảnh đơn lẻ"""
    image = cv2.imread(image_path)
    if image is None:
        return None, None
        
    faces = detect_and_crop_faces(image)

    if not faces:
        return None, None

    preprocessed_faces = preprocess_faces(faces)
    predictions = model.predict(np.array(preprocessed_faces))
    avg_prediction = float(np.mean(predictions))

    label = 'FAKE' if avg_prediction >= 0.5 else 'REAL'
    return label, avg_prediction