import React, { useState, useEffect } from 'react';
import { getHistory, clearHistory, deleteHistoryItem } from '../services/historyService';
import { HistoryItem, MediaType } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const HistorySection: React.FC = () => {
    const { t, language } = useLanguage();
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);

    useEffect(() => {
        setHistory(getHistory());
    }, []);

    const handleClearHistory = () => {
        if (window.confirm(t.history.confirm_clear)) {
            clearHistory();
            setHistory([]);
            setSelectedItem(null);
        }
    };

    const handleDeleteItem = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        const updated = deleteHistoryItem(id);
        setHistory(updated);
        if (selectedItem?.id === id) {
            setSelectedItem(null);
        }
    };

    const formatDate = (timestamp: number) => {
        // Use 'vi-VN' if language is Vietnamese, otherwise 'en-US'
        const locale = language === 'vi' ? 'vi-VN' : 'en-US';
        return new Date(timestamp).toLocaleString(locale, {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getScoreColor = (score: number) => {
        if (score < 30) return 'text-green-600 bg-green-50 border-green-200';
        if (score < 70) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
        return 'text-red-600 bg-red-50 border-red-200';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
             <div className="flex justify-between items-center mb-10">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-900">
                        {t.history.title}
                    </h2>
                    <p className="mt-2 text-gray-500">
                        {t.history.desc}
                    </p>
                </div>
                {history.length > 0 && (
                    <button 
                        onClick={handleClearHistory}
                        className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
                    >
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        {t.history.btn_clear}
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* List View */}
                <div className="lg:col-span-1 space-y-4">
                    {history.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <p className="mt-2 text-gray-500 font-medium">{t.history.empty}</p>
                        </div>
                    ) : (
                        history.map((item) => (
                            <div 
                                key={item.id}
                                onClick={() => setSelectedItem(item)}
                                className={`relative p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md ${
                                    selectedItem?.id === item.id 
                                        ? 'border-blue-500 bg-blue-50 shadow-md ring-1 ring-blue-500' 
                                        : 'border-gray-200 bg-white hover:border-blue-300'
                                }`}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                            item.mediaType === MediaType.IMAGE ? 'bg-cyan-100 text-cyan-600' :
                                            item.mediaType === MediaType.VIDEO ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'
                                        }`}>
                                            {item.mediaType === MediaType.IMAGE && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                                            {item.mediaType === MediaType.VIDEO && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
                                            {item.mediaType === MediaType.AUDIO && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 truncate max-w-[150px]">{item.fileName}</p>
                                            <p className="text-xs text-gray-500">{formatDate(item.timestamp)}</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={(e) => handleDeleteItem(e, item.id)}
                                        className="text-gray-400 hover:text-red-500 p-1"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>
                                <div className="mt-3 flex justify-between items-center">
                                    <span className={`text-xs font-bold px-2 py-1 rounded border ${getScoreColor(item.confidenceScore)}`}>
                                        {t.history.score_label} {item.confidenceScore}%
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Detail View */}
                <div className="lg:col-span-2">
                    {selectedItem ? (
                        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 sticky top-24 animate-fade-in">
                             <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{selectedItem.fileName}</h3>
                                    <div className="flex space-x-3 text-sm text-gray-500">
                                        <span>{formatDate(selectedItem.timestamp)}</span>
                                        <span>•</span>
                                        <span>{selectedItem.mediaType}</span>
                                    </div>
                                </div>
                                <div className={`px-4 py-2 rounded-lg text-center ${getScoreColor(selectedItem.confidenceScore)}`}>
                                    <div className="text-xs font-medium uppercase">Score</div>
                                    <div className="text-2xl font-bold">{selectedItem.confidenceScore}%</div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                                        <svg className="w-5 h-5 mr-2 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {t.history.signs}
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedItem.indicators.length > 0 ? (
                                            selectedItem.indicators.map((sign, idx) => (
                                                <span key={idx} className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-medium border border-red-100">
                                                    {sign}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-gray-500 italic">{t.history.no_signs}</span>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                                        <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {t.history.analysis}
                                    </h4>
                                    <div className="bg-gray-50 p-4 rounded-lg text-gray-700 leading-relaxed text-sm">
                                        {selectedItem.detailedAnalysis}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-300 text-gray-400">
                            <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                            <p className="text-lg font-medium">{t.history.empty_desc}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};