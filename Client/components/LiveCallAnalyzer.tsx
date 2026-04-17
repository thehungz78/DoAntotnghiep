import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { analyzeFrame, analyzeDeepScan, analyzeStreamChunk } from '../services/geminiService';
import { AnalysisResult } from '../types';

export const LiveCallAnalyzer: React.FC = () => {
    const { t, language } = useLanguage();
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isStreamActive, setIsStreamActive] = useState(false);
    const [lastResult, setLastResult] = useState<AnalysisResult | null>(null);
    const [deepResult, setDeepResult] = useState<AnalysisResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isDeepScanning, setIsDeepScanning] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [history, setHistory] = useState<{time: string, score: number, status: string}[]>([]);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const analysisTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const [useCamera, setUseCamera] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            
            // Create a preview
            const url = URL.createObjectURL(file);
            
            // Draw to canvas to get base64
            const img = new Image();
            img.onload = async () => {
                if (canvasRef.current) {
                    canvasRef.current.width = img.width;
                    canvasRef.current.height = img.height;
                    const ctx = canvasRef.current.getContext('2d');
                    if (ctx) {
                        ctx.drawImage(img, 0, 0);
                        const base64 = canvasRef.current.toDataURL('image/jpeg', 0.9);
                        
                        // Trigger Deep Scan immediately
                        setIsDeepScanning(true);
                        try {
                            const result = await analyzeDeepScan(base64, language);
                            setDeepResult(result);
                        } catch (err) {
                            console.error("Upload analysis error:", err);
                            setError("Analysis failed. Please try again.");
                        } finally {
                            setIsDeepScanning(false);
                        }
                    }
                }
            };
            img.src = url;
        }
    };

    useEffect(() => {
        if (isStreamActive && videoRef.current && streamRef.current) {
            console.log("Attaching stream to video element");
            videoRef.current.srcObject = streamRef.current;
            videoRef.current.play().catch(e => console.error("Auto-play error:", e));
        }
    }, [isStreamActive]);

    const startCapture = async (mode: 'screen' | 'camera') => {
        try {
            setError(null);
            let stream: MediaStream;

            if (mode === 'screen') {
                // Check for mobile devices where screen sharing is often not supported
                const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                if (isMobile) {
                    throw new Error(t.live.error_mobile || "Screen sharing is not supported on mobile devices. Please use Camera.");
                }

                if (!navigator.mediaDevices?.getDisplayMedia) {
                    throw new Error("Screen sharing is not supported in this browser/device.");
                }
                
                // Simplify constraints to avoid OverconstrainedError and improve compatibility
                stream = await navigator.mediaDevices.getDisplayMedia({
                    video: true,
                    audio: true // Request audio for multimodal analysis
                });
                setUseCamera(false);
            } else {
                stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: { ideal: 1280 },
                        height: { ideal: 720 }
                    },
                    audio: true // Request audio for multimodal analysis
                });
                setUseCamera(true);
            }

            streamRef.current = stream;
            // Set active first to mount the video element. 
            // The useEffect above will handle attaching the stream once mounted.
            setIsStreamActive(true);

            // Stop stream when user stops it via browser UI
            stream.getVideoTracks()[0].onended = () => {
                stopCapture();
            };

            // Start analysis loop using MediaRecorder for video/audio chunks
            startMediaRecorder(stream);

        } catch (err: any) {
            console.error("Error starting capture:", err);
            let msg = t.live.error_generic || "Could not start capture.";
            
            const isPermissionError = 
                err.name === 'NotAllowedError' || 
                err.message?.includes('Permission denied') || 
                err.message?.includes('user denied');

            if (isPermissionError) {
                msg = t.live.error_permission || "Permission denied. Please allow access.";
                if (mode === 'screen') {
                    msg += " " + (t.live.error_screen_permission || "Try using Camera or Upload Screenshot.");
                }
            } else if (err.name === 'NotSupportedError') {
                msg = t.live.error_unsupported || "Feature not supported in this browser.";
            } else if (err.message) {
                msg = `${t.live.error_prefix || "Error"}: ${err.message}`;
            }
            
            setError(msg);
        }
    };

    const startMediaRecorder = (stream: MediaStream) => {
        try {
            // Use a supported mime type
            const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus') 
                ? 'video/webm;codecs=vp8,opus' 
                : 'video/webm';

            // Optimize: Low bitrate (250kbps) for faster upload/processing
            const options = { mimeType, bitsPerSecond: 250000 };
            const recorder = new MediaRecorder(stream, options);
            mediaRecorderRef.current = recorder;

            recorder.ondataavailable = async (event) => {
                if (event.data.size > 0) {
                    await analyzeChunk(event.data);
                }
            };

            // Start the sampling loop
            recordNextSample();
        } catch (e) {
            console.error("MediaRecorder error:", e);
            // Fallback to frame-based analysis if recorder fails
            startAnalysisLoop();
        }
    };

    const recordNextSample = () => {
        if (!mediaRecorderRef.current || !isStreamActive) return;
        
        try {
            if (mediaRecorderRef.current.state === 'inactive') {
                // Record for 2 seconds (short clip)
                mediaRecorderRef.current.start();
                setTimeout(() => {
                    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
                        mediaRecorderRef.current.stop();
                    }
                }, 2000);
            }
        } catch (e) {
            console.error("Recording sample error:", e);
        }
    };

    const analyzeChunk = async (blob: Blob) => {
        // If already analyzing, skip (though manual loop shouldn't trigger this)
        if (isAnalyzing) return;
        
        setIsAnalyzing(true);
        setError(null);

        try {
            const result = await analyzeStreamChunk(blob, language);
            setLastResult(result);
            
            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            setLastUpdated(timeStr);
            
            setHistory(prev => {
                const newItem = {
                    time: timeStr,
                    score: result.confidenceScore,
                    status: result.confidenceScore < 50 ? 'Safe' : 'Fake'
                };
                return [newItem, ...prev].slice(0, 5);
            });
        } catch (err: any) {
            console.error("Chunk analysis error:", err);
            
            if (err.message?.includes('429') || err.message?.includes('quota')) {
                setError(t.live.error_quota || "System busy. Slowing down...");
                // If quota exceeded, wait longer (10s)
                analysisTimeoutRef.current = setTimeout(() => {
                    if (isStreamActive) recordNextSample();
                }, 10000);
                return; // Return early to skip normal schedule
            }
        } finally {
            setIsAnalyzing(false);
            // Schedule next sample after 6 seconds to respect rate limits
            // Total cycle: 2s record + analysis time + 6s wait ~= 10s (6 RPM)
            if (isStreamActive && !analysisTimeoutRef.current) {
                analysisTimeoutRef.current = setTimeout(() => {
                    if (isStreamActive) recordNextSample();
                }, 6000);
            }
        }
    };

    const stopCapture = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current = null;
        }
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        if (analysisTimeoutRef.current) {
            clearTimeout(analysisTimeoutRef.current);
            analysisTimeoutRef.current = null;
        }
        setIsStreamActive(false);
        setLastResult(null);
        setIsAnalyzing(false);
    };

    const handleDeepScan = async () => {
        if (!videoRef.current || !canvasRef.current || !isStreamActive || isDeepScanning) return;

        setIsDeepScanning(true);
        try {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');

            if (!context) return;

            // Use full resolution for deep scan
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const base64Image = canvas.toDataURL('image/jpeg', 0.9); // High quality

            const result = await analyzeDeepScan(base64Image, language);
            setDeepResult(result);
        } catch (err) {
            console.error("Deep scan error:", err);
            setError("Deep scan failed. Please try again.");
        } finally {
            setIsDeepScanning(false);
        }
    };

    const captureAndAnalyze = async () => {
        if (!videoRef.current || !canvasRef.current || !isStreamActive) return;
        if (isAnalyzing) return; // Skip if previous analysis is still running

        setIsAnalyzing(true);
        try {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');

            if (!context) return;

            // Optimize image size for speed (Max width 480px)
            // Reducing resolution significantly speeds up upload and inference time
            const MAX_WIDTH = 480;
            const scale = video.videoWidth > MAX_WIDTH ? MAX_WIDTH / video.videoWidth : 1;
            canvas.width = video.videoWidth * scale;
            canvas.height = video.videoHeight * scale;

            // Draw current frame
            context.drawImage(video, 0, 0, canvas.width, canvas.height);

            // Convert to base64 with optimized quality (0.5)
            const base64Image = canvas.toDataURL('image/jpeg', 0.5);

            // Analyze
            const result = await analyzeFrame(base64Image, language);
            setLastResult(result);
            
            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            setLastUpdated(timeStr);
            
            setHistory(prev => {
                const newItem = {
                    time: timeStr,
                    score: result.confidenceScore,
                    status: result.confidenceScore < 50 ? 'Safe' : 'Fake'
                };
                return [newItem, ...prev].slice(0, 5); // Keep last 5
            });

        } catch (err) {
            console.error("Analysis loop error:", err);
            // Don't set global error to avoid interrupting the flow, just log it
        } finally {
            setIsAnalyzing(false);
        }
    };

    const startAnalysisLoop = () => {
        // Analyze every 1 second for faster feedback (will skip if previous request is pending)
        intervalRef.current = setInterval(captureAndAnalyze, 1000);
        // Run once immediately
        setTimeout(captureAndAnalyze, 500);
    };

    useEffect(() => {
        return () => {
            stopCapture();
        };
    }, []);

    const getScoreColor = (score: number) => {
        if (score < 30) return 'text-green-600';
        if (score < 70) return 'text-yellow-600';
        return 'text-red-600';
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    {t.live.title}
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                    {t.live.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Video Area */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="relative bg-black rounded-2xl overflow-hidden shadow-xl aspect-video flex items-center justify-center border border-gray-800">
                        {!isStreamActive ? (
                            <div className="text-center p-8">
                                <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <p className="text-gray-400 mb-6 max-w-md mx-auto">
                                    {t.live.instruction}
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button
                                        onClick={() => startCapture('screen')}
                                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
                                    >
                                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        {t.live.btn_start} (Screen)
                                    </button>
                                    <button
                                        onClick={() => startCapture('camera')}
                                        className="px-8 py-3 bg-gray-700 hover:bg-gray-800 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
                                    >
                                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                        </svg>
                                        Use Camera
                                    </button>
                                </div>
                                <div className="mt-6">
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-sm text-gray-400 hover:text-white underline flex items-center justify-center mx-auto"
                                    >
                                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                        </svg>
                                        {t.live.btn_upload}
                                    </button>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handleFileUpload}
                                    />
                                </div>
                            </div>
                        ) : (
                            <>
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    onLoadedMetadata={() => {
                                        console.log("Video metadata loaded");
                                        videoRef.current?.play().catch(e => console.error("Play error:", e));
                                    }}
                                    className={`w-full h-full object-contain ${useCamera ? 'scale-x-[-1]' : ''}`}
                                />
                                <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                                    <span className="flex h-3 w-3 relative">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                    <span className="bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                                        {useCamera ? 'CAMERA' : 'SCREEN'} LIVE
                                    </span>
                                </div>
                                {!useCamera && (
                                    <div className="absolute bottom-20 left-0 right-0 text-center pointer-events-none">
                                        <p className="text-white/70 text-xs bg-black/30 inline-block px-2 py-1 rounded">
                                            {t.live.black_screen_hint || "If screen is black: Ensure the shared window is not minimized."}
                                        </p>
                                    </div>
                                )}
                                <button
                                    onClick={stopCapture}
                                    className="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-red-600/90 hover:bg-red-700 text-white font-medium rounded-full backdrop-blur-sm transition-colors shadow-lg"
                                >
                                    {t.live.btn_stop}
                                </button>
                            </>
                        )}
                        <canvas ref={canvasRef} className="hidden" />
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 flex flex-col gap-2">
                            <div className="flex items-center font-bold">
                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {error}
                            </div>
                            <div className="text-sm ml-7 text-red-600">
                                <p>Troubleshooting:</p>
                                <ul className="list-disc list-inside">
                                    <li>Ensure you granted permission in the browser popup.</li>
                                    <li>If "Screen" fails, try "Camera" and point it at your screen.</li>
                                    <li>Some browsers block screen sharing in preview windows.</li>
                                </ul>
                            </div>
                        </div>
                    )}

                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-yellow-700">
                                    {t.live.warning}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Analysis Panel */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 h-full flex flex-col">
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center">
                                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                {t.detector.result_title}
                            </h3>
                        </div>

                        <div className="p-6 flex-grow flex flex-col justify-center">
                            {!isStreamActive ? (
                                <div className="text-center text-gray-400 py-10">
                                    <p>{t.live.instruction}</p>
                                </div>
                            ) : !lastResult ? (
                                <div className="text-center py-10">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                    <p className="text-gray-600 animate-pulse">{t.live.status_analyzing}</p>
                                </div>
                            ) : (
                                <div className="space-y-6 animate-fade-in">
                                    <div className="text-center">
                                        <div className={`text-5xl font-extrabold mb-2 ${getScoreColor(lastResult.confidenceScore)}`}>
                                            {lastResult.confidenceScore}%
                                        </div>
                                        <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
                                            {t.live.confidence}
                                        </p>
                                        {lastUpdated && (
                                            <p className="text-xs text-gray-400 mt-1">
                                                {t.live.last_updated}: {lastUpdated}
                                            </p>
                                        )}
                                    </div>

                                    <div className={`p-4 rounded-xl text-center font-bold text-lg ${
                                        lastResult.confidenceScore < 50 
                                            ? 'bg-green-100 text-green-800 border border-green-200' 
                                            : 'bg-red-100 text-red-800 border border-red-200'
                                    }`}>
                                        {lastResult.confidenceScore < 50 ? t.live.status_safe : t.live.status_fake}
                                    </div>

                                    {/* History Section */}
                                    {history.length > 0 && (
                                        <div className="bg-gray-50 rounded-lg p-3">
                                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">{t.live.history_title}</h4>
                                            <div className="space-y-1">
                                                {history.map((item, idx) => (
                                                    <div key={idx} className="flex justify-between text-xs">
                                                        <span className="text-gray-500">{item.time}</span>
                                                        <span className={`font-bold ${item.score < 50 ? 'text-green-600' : 'text-red-600'}`}>
                                                            {item.score}% ({item.status})
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div>
                                        <h4 className="font-semibold text-gray-700 mb-3 text-sm uppercase">
                                            {t.detector.signs_title}
                                        </h4>
                                        <ul className="space-y-2">
                                            {lastResult.indicators.length > 0 ? (
                                                lastResult.indicators.map((sign, idx) => (
                                                    <li key={idx} className="flex items-start text-sm text-gray-600 bg-gray-50 p-2 rounded">
                                                        <span className="text-red-500 mr-2 font-bold">•</span>
                                                        {sign}
                                                    </li>
                                                ))
                                            ) : (
                                                <li className="text-sm text-gray-400 italic text-center py-2">
                                                    {t.detector.no_signs}
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                    
                                    {isAnalyzing && (
                                        <div className="flex items-center justify-center text-xs text-blue-500 mt-4">
                                            <svg className="animate-spin -ml-1 mr-2 h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            {t.live.analyzing_frame}
                                        </div>
                                    )}

                                    <div className="pt-4 border-t border-gray-100 mt-4">
                                        <button
                                            onClick={handleDeepScan}
                                            disabled={isDeepScanning}
                                            className={`w-full py-3 rounded-xl font-bold text-white shadow-md transition-all ${
                                                isDeepScanning 
                                                    ? 'bg-gray-400 cursor-not-allowed' 
                                                    : 'bg-purple-600 hover:bg-purple-700 hover:shadow-lg transform hover:-translate-y-0.5'
                                            }`}
                                        >
                                            {isDeepScanning ? (
                                                <span className="flex items-center justify-center">
                                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                                    {t.live.deep_scan_analyzing}
                                                </span>
                                            ) : (
                                                <span className="flex items-center justify-center">
                                                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                                    {t.live.deep_scan}
                                                </span>
                                            )}
                                        </button>
                                        <p className="text-xs text-gray-400 text-center mt-2">{t.live.deep_scan_desc}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Deep Scan Result Modal */}
            {deepResult && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-2xl font-bold text-purple-800 flex items-center">
                                <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                {t.live.deep_scan_result}
                            </h3>
                            <button onClick={() => setDeepResult(null)} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-6">
                            <div className={`p-4 rounded-xl text-center font-bold text-xl mb-6 ${
                                deepResult.confidenceScore < 50 
                                    ? 'bg-green-100 text-green-800 border border-green-200' 
                                    : 'bg-red-100 text-red-800 border border-red-200'
                            }`}>
                                {deepResult.confidenceScore < 50 ? t.live.status_safe : t.live.status_fake}
                                <div className="text-sm font-normal opacity-75 mt-1">
                                    {t.live.confidence}: {deepResult.confidenceScore}%
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-bold text-gray-800 mb-2">{t.detector.signs_title}</h4>
                                    <ul className="space-y-2">
                                        {deepResult.indicators.map((sign, idx) => (
                                            <li key={idx} className="flex items-start text-sm text-gray-700 bg-gray-50 p-3 rounded border border-gray-100">
                                                <span className="text-red-500 mr-2">•</span>
                                                {sign}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800 mb-2">{t.detector.analysis_title}</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                                        {deepResult.detailedAnalysis}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="mt-8 text-center">
                                <button 
                                    onClick={() => setDeepResult(null)}
                                    className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
