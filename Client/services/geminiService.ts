// services/geminiService.ts
import { AnalysisResult, MediaType } from '../types';

// ============================================================================
// 1. CHỨC NĂNG CHÍNH: PHÂN TÍCH DEEPFAKE (Đã kết nối với Xception_5o.h5)
// ============================================================================
const LOCAL_AI_ENDPOINT = 'http://127.0.0.1:8080/predict'
// Nhớ là phải có chữ 's' ở https nhé!

export const analyzeMedia = async (
    file: File, 
    type: MediaType, 
    lang: string
): Promise<AnalysisResult> => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch(LOCAL_AI_ENDPOINT, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`AI Service Error: ${response.status} - ${errorText}`);
        }

        const result: AnalysisResult = await response.json();
        return result;
    } catch (error) {
        console.error("Lỗi kết nối AI Service:", error);
        throw error;
    }
};

// ============================================================================
// 2. CÁC HÀM GIẢ LẬP (MOCKS): Dành cho Generator và Live Call để không bị lỗi UI
// ============================================================================

export const generateFaceSwapImage = async (
    sourceFile: File, 
    targetFile: File
): Promise<string> => {
    return URL.createObjectURL(targetFile); 
};

export const generateVideoWithFace = async (
    sourceFile: File, 
    prompt: string
): Promise<string> => {
    return "mock_video_url.mp4"; 
};

export const analyzeFrame = async (
    imageBase64: string, 
    lang: string
): Promise<AnalysisResult> => {
    return {
        isDeepfake: false,
        confidenceScore: 10,
        indicators: [],
        detailedAnalysis: "Khung hình có vẻ an toàn.",
        mediaType: "IMAGE"
    };
};

export const analyzeDeepScan = async (
    videoBlob: Blob, 
    lang: string
): Promise<AnalysisResult> => {
    return {
        isDeepfake: false,
        confidenceScore: 50,
        indicators: [],
        detailedAnalysis: "Phân tích sâu chưa khả dụng.",
        mediaType: "VIDEO"
    };
};

export const analyzeStreamChunk = async (
    audioBlob: Blob, 
    lang: string
): Promise<AnalysisResult> => {
    return {
        isDeepfake: false,
        confidenceScore: 0,
        indicators: [],
        detailedAnalysis: "Phân tích âm thanh chưa khả dụng.",
        mediaType: "AUDIO"
    };
};