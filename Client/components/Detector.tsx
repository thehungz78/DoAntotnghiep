import React, { useState, useRef } from 'react';
import { analyzeMedia } from '../services/geminiService';
import { addToHistory } from '../services/historyService';
import { AnalysisResult, MediaType } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const Detector: React.FC = () => {
    const { t, language } = useLanguage();
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            
            // 1. Validate File Upload (Size & Type)
            const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB
            const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'audio/mpeg', 'audio/wav'];
            
            if (selectedFile.size > MAX_FILE_SIZE) {
                setError(language === 'vi' ? 'Lỗi: File quá lớn. Vui lòng chọn file dưới 20MB.' : 'Error: File too large. Max size is 20MB.');
                return;
            }
            
            if (!allowedTypes.includes(selectedFile.type)) {
                 setError(language === 'vi' ? 'Lỗi: Định dạng file không được hỗ trợ.' : 'Error: Unsupported file format.');
                 return;
            }

            setFile(selectedFile);
            setResult(null);
            setError(null);
            setPreviewUrl(URL.createObjectURL(selectedFile));
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;

        // 2. Rate Limiting (Client-side mock)
        const lastAnalyzeTime = localStorage.getItem('last_analyze_time');
        const now = Date.now();
        if (lastAnalyzeTime && (now - parseInt(lastAnalyzeTime)) < 10000) { // 10 seconds cooldown
            setError(language === 'vi' ? 'Vui lòng đợi 10 giây trước khi phân tích tiếp.' : 'Please wait 10 seconds before analyzing again.');
            return;
        }

        setIsAnalyzing(true);
        setError(null);
        localStorage.setItem('last_analyze_time', now.toString());

        // 3. Logging (Mock)
        const logAction = (action: string, details: string) => {
            const logs = JSON.parse(localStorage.getItem('system_logs') || '[]');
            logs.unshift({ timestamp: Date.now(), action, details });
            localStorage.setItem('system_logs', JSON.stringify(logs.slice(0, 100))); // Keep last 100
        };

        try {
            let type = MediaType.IMAGE;
            if (file.type.startsWith('video')) type = MediaType.VIDEO;
            if (file.type.startsWith('audio')) type = MediaType.AUDIO;

            logAction('ANALYZE_START', `Started analyzing ${file.name} (${type})`);

            // Pass current language to API
            const analysis = await analyzeMedia(file, type, language);
            setResult(analysis);
            
            addToHistory(analysis, file.name);
            logAction('ANALYZE_SUCCESS', `Successfully analyzed ${file.name}`);

        } catch (err) {
            setError(t.detector.error);
            logAction('ANALYZE_ERROR', `Failed to analyze ${file.name}: ${err}`);
            console.error(err);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getScoreColor = (score: number) => {
        if (score < 30) return 'text-green-600';
        if (score < 70) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getScoreBg = (score: number) => {
        if (score < 30) return 'bg-green-100 border-green-400';
        if (score < 70) return 'bg-yellow-100 border-yellow-400';
        return 'bg-red-100 border-red-400';
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    {t.detector.title}
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                    {t.detector.subtitle}
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="p-8">
                    {!file ? (
                        <div 
                            className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-cyan-500 hover:bg-cyan-50 transition-all cursor-pointer group"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <svg className="mx-auto h-16 w-16 text-gray-400 group-hover:text-cyan-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <p className="mt-4 text-lg font-medium text-gray-700">
                                {t.detector.upload_title}
                            </p>
                            <p className="mt-2 text-sm text-gray-500">
                                {t.detector.upload_hint}
                            </p>
                            <input 
                                type="file" 
                                ref={fileInputRef}
                                className="hidden" 
                                accept="image/*,video/*,audio/*"
                                onChange={handleFileChange}
                            />
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="relative rounded-lg overflow-hidden bg-black flex justify-center items-center max-h-[500px]">
                                {file.type.startsWith('image') && <img src={previewUrl!} alt="Preview" className="max-h-[500px] object-contain" />}
                                {file.type.startsWith('video') && <video src={previewUrl!} controls className="max-h-[500px]" />}
                                {file.type.startsWith('audio') && (
                                    <div className="p-10 text-white flex flex-col items-center">
                                        <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                                        <audio src={previewUrl!} controls />
                                    </div>
                                )}
                                <button 
                                    onClick={() => { setFile(null); setPreviewUrl(null); setResult(null); }}
                                    className="absolute top-2 right-2 bg-white/80 p-2 rounded-full hover:bg-white text-gray-700"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>

                            {!result && (
                                <button
                                    onClick={handleAnalyze}
                                    disabled={isAnalyzing}
                                    className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1 ${
                                        isAnalyzing ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700'
                                    }`}
                                >
                                    {isAnalyzing ? (
                                        <span className="flex items-center justify-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            {t.detector.analyzing}
                                        </span>
                                    ) : t.detector.btn_analyze}
                                </button>
                            )}
                        </div>
                    )}

                    {error && (
                        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center">
                            <svg className="w-6 h-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {error}
                        </div>
                    )}

                    {result && (
                        <div className="mt-8 animate-fade-in">
                            <div className={`p-6 rounded-xl border-l-8 ${getScoreBg(result.confidenceScore)} shadow-sm`}>
                                <div className="flex flex-col md:flex-row md:items-center justify-between">
                                    <div className="mb-4 md:mb-0">
                                        <h3 className="text-xl font-bold text-gray-800 uppercase tracking-wide mb-1">{t.detector.result_title}</h3>
                                        <p className="text-gray-600">{t.detector.suspicion_level}</p>
                                    </div>
                                    <div className="flex items-center">
                                        <div className={`text-4xl font-extrabold ${getScoreColor(result.confidenceScore)}`}>
                                            {result.confidenceScore}%
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="w-full bg-gray-200 rounded-full h-4 mt-4 overflow-hidden">
                                    <div 
                                        className={`h-4 rounded-full transition-all duration-1000 ${
                                            result.confidenceScore < 30 ? 'bg-green-500' : result.confidenceScore < 70 ? 'bg-yellow-500' : 'bg-red-600'
                                        }`} 
                                        style={{ width: `${result.confidenceScore}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between text-xs text-gray-500 mt-1">
                                    <span>{t.detector.safe}</span>
                                    <span>{t.detector.suspicious}</span>
                                    <span>{t.detector.dangerous}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                    <h4 className="font-bold text-slate-800 flex items-center mb-4">
                                        <svg className="w-5 h-5 mr-2 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {t.detector.signs_title}
                                    </h4>
                                    <ul className="space-y-2">
                                        {result.indicators.map((sign, idx) => (
                                            <li key={idx} className="flex items-start text-sm text-gray-700 bg-white p-3 rounded border border-gray-100 shadow-sm">
                                                <span className="text-red-500 mr-2">•</span>
                                                {sign}
                                            </li>
                                        ))}
                                        {result.indicators.length === 0 && (
                                            <li className="text-sm text-gray-500 italic">{t.detector.no_signs}</li>
                                        )}
                                    </ul>
                                </div>

                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                    <h4 className="font-bold text-slate-800 flex items-center mb-4">
                                        <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {t.detector.analysis_title}
                                    </h4>
                                    <p className="text-sm text-gray-700 leading-relaxed text-justify">
                                        {result.detailedAnalysis}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
