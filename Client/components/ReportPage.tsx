import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface ReportItem {
    id: string;
    type: string;
    target: string;
    detail: string;
    timestamp: number;
    isOwn: boolean;
}

export const ReportPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [submitted, setSubmitted] = useState(false);
    
    // Form States
    const [formType, setFormType] = useState('');
    const [formPlatform, setFormPlatform] = useState('');
    const [formDetail, setFormDetail] = useState('');
    const [formTargetInfo, setFormTargetInfo] = useState('');

    const [reports, setReports] = useState<ReportItem[]>([]);

    const seedReports: ReportItem[] = [
        { id: 'seed-1', type: 'VIDEO DEEPFAKE', target: 'Vietcombank', detail: 'Fake bank employee requiring face scan...', timestamp: Date.now() - 300000, isOwn: false },
        { id: 'seed-2', type: 'VOICE CLONE', target: 'Zalo', detail: 'AI Voice mimicking relative asking for money...', timestamp: Date.now() - 720000, isOwn: false },
        { id: 'seed-3', type: 'SCAM COIN', target: 'Telegram', detail: 'Using celebrity deepfake for crypto scam.', timestamp: Date.now() - 1800000, isOwn: false },
    ];

    useEffect(() => {
        const storedReports = localStorage.getItem('user_reports');
        if (storedReports) {
            setReports(JSON.parse(storedReports));
        } else {
            setReports(seedReports);
        }

        const interval = setInterval(() => {
            const platforms = ['Facebook', 'TikTok', 'Zalo', 'Bank App', 'Telegram'];
            const types = ['VIDEO DEEPFAKE', 'VOICE CLONE', 'LOVE SCAM', 'MALICIOUS APP'];
            
            const randomReport: ReportItem = {
                id: `sim-${Date.now()}`,
                type: types[Math.floor(Math.random() * types.length)],
                target: platforms[Math.floor(Math.random() * platforms.length)],
                detail: "Hidden content...",
                timestamp: Date.now(),
                isOwn: false
            };

            setReports(prev => [randomReport, ...prev.slice(0, 49)]); 
        }, 15000);

        return () => clearInterval(interval);
    }, []);

    const getTimeAgo = (timestamp: number) => {
        const seconds = Math.floor((Date.now() - timestamp) / 1000);
        if (seconds < 60) return t.report.just_now;
        const minutes = Math.floor(seconds / 60);
        return `${minutes} ${t.report.mins_ago}`;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Rate Limiting (Client-side mock)
        const lastReportTime = localStorage.getItem('last_report_time');
        const now = Date.now();
        if (lastReportTime && (now - parseInt(lastReportTime)) < 30000) { // 30 seconds cooldown
            alert(language === 'vi' ? 'Vui lòng đợi 30 giây trước khi gửi báo cáo tiếp theo.' : 'Please wait 30 seconds before submitting another report.');
            return;
        }

        const newReport: ReportItem = {
            id: crypto.randomUUID(),
            type: formType,
            target: formPlatform,
            detail: formDetail,
            timestamp: Date.now(),
            isOwn: true
        };

        const updatedReports = [newReport, ...reports];
        setReports(updatedReports);
        localStorage.setItem('user_reports', JSON.stringify(updatedReports));
        localStorage.setItem('last_report_time', now.toString());

        // Logging
        const logs = JSON.parse(localStorage.getItem('system_logs') || '[]');
        logs.unshift({ timestamp: now, action: 'REPORT_SUBMITTED', details: `Reported ${formType} on ${formPlatform}` });
        localStorage.setItem('system_logs', JSON.stringify(logs.slice(0, 100)));

        setSubmitted(true);
        setFormType('');
        setFormPlatform('');
        setFormDetail('');
        setFormTargetInfo('');

        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-12">
            {/* Header */}
            <div className="bg-red-900 py-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <h1 className="text-3xl font-extrabold text-white sm:text-4xl relative z-10">
                   {t.report.header_title}
                </h1>
                <p className="mt-4 text-xl text-red-100 max-w-2xl mx-auto relative z-10">
                    {t.report.header_desc}
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* LEFT COLUMN: FORM */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden relative">
                        {submitted && (
                            <div className="absolute inset-0 z-10 bg-white/95 flex flex-col items-center justify-center animate-fade-in text-center p-6">
                                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 shadow-lg ring-4 ring-green-50">
                                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Submitted!</h3>
                            </div>
                        )}

                        <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                            <h3 className="font-bold text-lg text-gray-800 flex items-center">
                                <span className="w-2 h-6 bg-red-600 mr-3 rounded-full"></span>
                                {t.report.form_title}
                            </h3>
                            <span className="text-xs text-gray-500 italic">{t.report.form_hint}</span>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">{t.report.type_label}</label>
                                    <select 
                                        required 
                                        value={formType}
                                        onChange={(e) => setFormType(e.target.value)}
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 p-2.5 border"
                                    >
                                        <option value="">{t.report.type_placeholder}</option>
                                        <option value="VIDEO DEEPFAKE">Video Deepfake</option>
                                        <option value="VOICE CLONE">Voice Clone</option>
                                        <option value="PHISHING APP">Fake App/Phishing</option>
                                        <option value="BLACKMAIL">Blackmail</option>
                                        <option value="SCAM">Financial Scam</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">{t.report.platform_label}</label>
                                    <select 
                                        required 
                                        value={formPlatform}
                                        onChange={(e) => setFormPlatform(e.target.value)}
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 p-2.5 border"
                                    >
                                        <option value="">{t.report.platform_placeholder}</option>
                                        <option value="Facebook">Facebook / Messenger</option>
                                        <option value="Zalo">Zalo</option>
                                        <option value="Telegram">Telegram</option>
                                        <option value="TikTok">TikTok</option>
                                        <option value="Bank">Banking App</option>
                                        <option value="Phone">Phone Call</option>
                                    </select>
                                </div>
                            </div>

                            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                                <h4 className="text-sm font-bold text-red-800 mb-3 uppercase flex items-center">
                                    {t.report.target_label}
                                </h4>
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">{t.report.target_hint}</label>
                                        <input 
                                            type="text" 
                                            value={formTargetInfo}
                                            onChange={(e) => setFormTargetInfo(e.target.value)}
                                            placeholder={t.report.target_desc}
                                            className="w-full border-gray-300 rounded shadow-sm focus:ring-red-500 focus:border-red-500 text-sm p-2 border" 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">{t.report.detail_label} <span className="text-red-500">*</span></label>
                                <textarea 
                                    required
                                    rows={4} 
                                    value={formDetail}
                                    onChange={(e) => setFormDetail(e.target.value)}
                                    placeholder={t.report.detail_placeholder}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 p-3 border"
                                ></textarea>
                            </div>

                            <button type="submit" className="w-full bg-red-600 border border-transparent rounded-lg shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-red-700 transition-all transform hover:-translate-y-1 font-bold shadow-red-200">
                                {t.report.btn_submit}
                            </button>
                        </form>
                    </div>

                    {/* RIGHT COLUMN: COMMUNITY FEED */}
                    <div className="space-y-8">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-[650px]">
                            <div className="bg-slate-900 px-6 py-4 border-b border-gray-800 flex-shrink-0 flex justify-between items-center">
                                <h3 className="text-white font-bold flex items-center">
                                    <span className="relative flex h-3 w-3 mr-3">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                    {t.report.feed_title}
                                </h3>
                                <span className="text-[10px] bg-slate-700 text-gray-300 px-2 py-1 rounded">Real-time</span>
                            </div>
                            
                            <div className="divide-y divide-gray-100 overflow-y-auto flex-grow scroll-smooth bg-slate-50">
                                {reports.length === 0 ? (
                                    <div className="p-8 text-center text-gray-500">Waiting for data...</div>
                                ) : (
                                    reports.map((report) => (
                                        <div 
                                            key={report.id} 
                                            className={`p-4 transition-all animate-fade-in border-l-4 ${
                                                report.isOwn ? 'bg-blue-50 border-blue-500' : 'bg-white hover:bg-gray-50 border-red-400'
                                            }`}
                                        >
                                            {/* Header Line */}
                                            <div className="flex justify-between items-start mb-2">
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                                                    report.isOwn ? 'text-blue-700 bg-blue-100' : 'text-red-600 bg-red-50 border border-red-100'
                                                }`}>
                                                    {report.type}
                                                </span>
                                                <span className="text-xs text-gray-400 flex items-center whitespace-nowrap ml-2">
                                                    {getTimeAgo(report.timestamp)}
                                                </span>
                                            </div>

                                            {/* Target Info */}
                                            <p className="text-sm text-gray-900 mb-1">
                                                <span className="font-bold">{t.report.platform_label}: </span> 
                                                <span className={report.isOwn ? 'text-blue-700 font-medium' : 'text-gray-700'}>
                                                    {report.target}
                                                </span>
                                            </p>

                                            {/* Content Logic: Hide if not own */}
                                            <div className={`mt-2 p-3 rounded text-sm leading-relaxed border ${
                                                report.isOwn ? 'bg-white border-blue-100 text-gray-700' : 'bg-gray-100 border-gray-200 text-gray-400 italic flex items-center'
                                            }`}>
                                                {report.isOwn ? (
                                                    <span>"{report.detail}"</span>
                                                ) : (
                                                    <span className="flex items-center">
                                                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                                        {t.report.hidden_content}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                         <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-200 shadow-sm">
                            <h4 className="text-yellow-800 font-bold text-sm mb-2 flex items-center">
                                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                {t.report.privacy_badge}
                            </h4>
                            <p className="text-xs text-yellow-800 leading-relaxed text-justify">
                                {t.report.privacy_desc}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
