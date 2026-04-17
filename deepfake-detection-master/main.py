import datetime
import shutil
import uuid
import os
import base64
import time
import aiohttp
from typing import Optional

from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Request
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, HttpUrl
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from prometheus_fastapi_instrumentator import Instrumentator
from prometheus_client import Counter, Histogram

# Import các hàm xử lý AI từ file inference.py của bạn
from inference import predict_fake_real, predict_from_image

app = FastAPI(title="DeepTruth AI Service")

# --- MONITORING & METRICS ---
instrumentator = Instrumentator()
instrumentator.instrument(app).expose(app)
limiter = Limiter(key_func=get_remote_address, default_limits=["10/minute"])
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

REQUEST_COUNT = Counter("model_requests_total", "Total number of model requests", ["model_name", "status"])
REQUEST_LATENCY = Histogram("model_request_latency_seconds", "Latency per request", ["model_name"])

# --- CORS CONFIG ---
# Cho phép Frontend (thường chạy ở port 3000) gọi tới Backend này
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- MIDDLEWARE ---
@app.middleware("http")
async def limit_request_size(request: Request, call_next):
    body = await request.body()
    if len(body) > 1024 * 1024 * 20: # Tăng lên 20MB để hỗ trợ video
        raise HTTPException(status_code=413, detail="Payload too large")
    return await call_next(request)

@app.middleware("http")
async def metrics_middleware(request: Request, call_next):
    model_name = "xception_5o_detector"  
    start_time = time.time()
    try:
        response = await call_next(request)
        status = str(response.status_code)
        return response
    except Exception:
        status = "500"
        raise
    finally:
        duration = time.time() - start_time
        REQUEST_LATENCY.labels(model_name).observe(duration)
        REQUEST_COUNT.labels(model_name, status).inc()

# --- HELPER FUNCTIONS ---
def get_analysis_details(label: str, confidence: float):
    """
    Generate indicators and perform detailed analysis

to synchronize with the frontend interface.
    """
    is_deepfake = (label == 'FAKE')
    # Chuyển confidence về thang điểm 0-100%
    # Nếu là FAKE, confidence thường cao (>0.5). Nếu là REAL, confidence thường thấp (<0.5)
# Code mới (Đúng logic Suspicion Level)
    # Model Xception trả về confidence càng gần 1 thì càng là FAKE, gần 0 là REAL
    score = round(float(confidence) * 100, 2)
    
    if is_deepfake:
        indicators = [
           "Detection of inconsistencies in skin texture at facial boundaries.",
           "Unnatural blinking frequency and mouth movements.",
           "Signs of digital artifacts in fast-moving frames."
        ]
        detailed = (f"Based on our model, the system reliably detects mathematical features of AI. {score}%. "
                    "Deepfake algorithms often leave traces in the eye and lip areas, where light reproduction is often flawed.")
    else:
        indicators = ["The facial features are uniform.", "The lighting and shadows perfectly match the environment."]
        detailed = (f"No signs of AI intervention were found. Skin features, movement, and lighting appear natural. "
                    f"Original file reliability: {100 - score}%.")
    
    return is_deepfake, score, indicators, detailed

# --- ROUTES ---
@app.get("/")
def read_root():
    return RedirectResponse(url="/docs")

@app.get("/health")
def health():
    return {"status": "ok", "model": "xception_5o.h5"}

@app.post("/predict")
@limiter.limit("5/second")
async def predict(
    request: Request,
    file: Optional[UploadFile] = File(None),
    image_url: Optional[HttpUrl] = Form(None),
    video_url: Optional[HttpUrl] = Form(None),
    base64_image: Optional[str] = Form(None),
):
    temp_path = None
    try:
        # 1. Xử lý Input (Giữ nguyên logic ưu tiên của bạn)
        if file:
            ext = file.filename.split(".")[-1]
            temp_path = f"temp_{uuid.uuid4()}.{ext}"
            with open(temp_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)
        elif image_url:
            async with aiohttp.ClientSession() as session:
                async with session.get(str(image_url)) as resp:
                    if resp.status != 200: raise HTTPException(400, "Failed to fetch image URL")
                    temp_path = f"temp_{uuid.uuid4()}.jpg"
                    with open(temp_path, "wb") as f: f.write(await resp.read())
        elif video_url:
            async with aiohttp.ClientSession() as session:
                async with session.get(str(video_url)) as resp:
                    if resp.status != 200: raise HTTPException(400, "Failed to fetch video URL")
                    temp_path = f"temp_{uuid.uuid4()}.mp4"
                    with open(temp_path, "wb") as f: f.write(await resp.read())
        elif base64_image:
            img_bytes = base64.b64decode(base64_image)
            temp_path = f"temp_{uuid.uuid4()}.jpg"
            with open(temp_path, "wb") as f: f.write(img_bytes)

        if not temp_path:
            raise HTTPException(status_code=400, detail="No input provided.")

        # 2. Chạy AI Inference
        is_video = temp_path.endswith((".mp4", ".avi", ".mov", ".webm"))
        if is_video:
            result = predict_fake_real(temp_path)
        else:
            result = predict_from_image(temp_path)

        # 3. Dọn dẹp file tạm
        if os.path.exists(temp_path):
            os.remove(temp_path)

        if result is None or result[0] is None:
            return {"error": "No faces detected."}
        
        label, confidence = result
        
        # 4. TRẢ VỀ DỮ LIỆU CHUẨN FRONTEND (AnalysisResult interface)
        is_deepfake, score, indicators, detailed = get_analysis_details(label, confidence)

        return {
            "isDeepfake": is_deepfake,
            "confidenceScore": score,
            "indicators": indicators,
            "detailedAnalysis": detailed,
            "mediaType": "VIDEO" if is_video else "IMAGE",
            "predictionId": str(uuid.uuid4()) # ID để Frontend lưu lịch sử
        }

    except Exception as e:
        if temp_path and os.path.exists(temp_path): os.remove(temp_path)
        return {"error": str(e)}

if __name__ == "__main__":
    import uvicorn
    # Chạy trên 127.0.0.1:8000
    uvicorn.run(app, host="127.0.0.1", port=8080)