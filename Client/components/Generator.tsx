import React, { useState, useRef } from 'react';
import { generateFaceSwapImage, generateVideoWithFace } from '../services/geminiService';
import { MediaType } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const Generator: React.FC = () => {
    const { t } = useLanguage();
    const [type, setType] = useState<MediaType>(MediaType.IMAGE);
    const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [targetFile, setTargetFile] = useState<File | null>(null);
    const [faceFile, setFaceFile] = useState<File | null>(null);
    const [targetPreview, setTargetPreview] = useState<string | null>(null);
    const [facePreview, setFacePreview] = useState<string | null>(null);

    const targetInputRef = useRef<HTMLInputElement>(null);
    const faceInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>, 
        setFile: (file: File | null) => void,
        setPreview: (url: string | null) => void,
        currentPreview: string | null
    ) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            setFile(file);
            if (currentPreview) URL.revokeObjectURL(currentPreview);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleGenerate = async () => {
        if (!faceFile) {
            setError("Please upload a source face image.");
            return;
        }
        if (!targetFile) {
            setError(type === MediaType.IMAGE ? "Please upload a target background image." : "Please upload a target background video.");
            return;
        }

        setIsGenerating(true);
        setError(null);
        setGeneratedUrl(null);

        try {
            let url = '';
            if (type === MediaType.IMAGE) {
                url = await generateFaceSwapImage(targetFile, faceFile);
            } else if (type === MediaType.VIDEO) {
                url = await generateVideoWithFace(targetFile, faceFile);
            }
            setGeneratedUrl(url);
        } catch (err: any) {
             const win = window as any;
             if (err.message === "KEY_REQUIRED" && win.aistudio) {
                setError(t.generator.error_key);
                try {
                     await win.aistudio.openSelectKey();
                } catch(e) {
                    console.error("Key selection failed", e);
                }
            } else {
                setError(t.generator.error_gen);
                console.error(err);
            }
        } finally {
            setIsGenerating(false);
        }
    };

    const isReady = targetFile && faceFile;

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
                <span className="inline-block py-1 px-3 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wide mb-4">
                    {t.generator.badge}
                </span>
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    {t.generator.title}
                </h2>
                <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
                    {t.generator.desc}
                    <br/><span className="text-sm italic text-red-500 font-medium">{t.generator.note}</span>
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="p-8">
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t.generator.label_type}</label>
                        <div className="flex space-x-4">
                            <button
                                onClick={() => setType(MediaType.IMAGE)}
                                className={`flex-1 py-3 rounded-lg border flex items-center justify-center font-medium transition-all ${
                                    type === MediaType.IMAGE ? 'border-cyan-500 bg-cyan-50 text-cyan-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                {t.generator.type_image}
                            </button>
                            <button
                                onClick={() => setType(MediaType.VIDEO)}
                                className={`flex-1 py-3 rounded-lg border flex items-center justify-center font-medium transition-all ${
                                    type === MediaType.VIDEO ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                {t.generator.type_video}
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {type === MediaType.IMAGE ? t.generator.target_image : t.generator.target_video}
                            </label>
                            <div 
                                onClick={() => targetInputRef.current?.click()}
                                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 transition-colors"
                            >
                                <input 
                                    type="file" 
                                    accept={type === MediaType.IMAGE ? "image/*" : "video/*"} 
                                    className="hidden" 
                                    ref={targetInputRef}
                                    onChange={(e) => handleFileChange(e, setTargetFile, setTargetPreview, targetPreview)}
                                />
                                {targetPreview ? (
                                    <div className="flex flex-col items-center">
                                        {type === MediaType.IMAGE ? (
                                            <img src={targetPreview} alt="Target Preview" className="h-32 object-contain rounded mb-2 shadow-sm" />
                                        ) : (
                                            <video src={targetPreview} className="h-32 object-contain rounded mb-2 shadow-sm" controls />
                                        )}
                                        <p className="text-xs text-green-600 font-medium truncate w-full px-2">{targetFile?.name}</p>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        {type === MediaType.IMAGE ? t.generator.target_image_hint : t.generator.target_video_hint}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">{t.generator.source_face}</label>
                            <div 
                                onClick={() => faceInputRef.current?.click()}
                                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 transition-colors"
                            >
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    ref={faceInputRef}
                                    onChange={(e) => handleFileChange(e, setFaceFile, setFacePreview, facePreview)}
                                />
                                {facePreview ? (
                                    <div className="flex flex-col items-center">
                                        <img src={facePreview} alt="Face Preview" className="h-32 object-contain rounded mb-2 shadow-sm" />
                                        <p className="text-xs text-green-600 font-medium truncate w-full px-2">{faceFile?.name}</p>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">{t.generator.source_face_hint}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating || !isReady}
                        className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg transition-all ${
                            isGenerating || !isReady ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'
                        }`}
                    >
                        {isGenerating ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                {t.generator.btn_generating}
                            </span>
                        ) : t.generator.btn_generate}
                    </button>

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center text-sm">
                            <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                             <span>{error}</span>
                        </div>
                    )}

                    {generatedUrl && (
                        <div className="mt-8 border-t border-gray-100 pt-8 animate-fade-in">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">{t.generator.result_title}</h3>
                            <div className="rounded-lg overflow-hidden bg-black shadow-lg">
                                {type === MediaType.IMAGE ? (
                                    <img src={generatedUrl} alt="Generated Deepfake" className="w-full h-auto" />
                                ) : (
                                    <video src={generatedUrl} controls className="w-full h-auto" />
                                )}
                            </div>
                            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
                                {t.generator.result_warning}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};