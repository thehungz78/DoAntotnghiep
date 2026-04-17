import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
    onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
    const { t } = useLanguage();

    return (
        <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 pt-16 pb-32 z-10">
            {/* Decorative background elements - Constrained with overflow-hidden here */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-10 right-10 w-32 h-32 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-800 border border-blue-700 text-blue-100 text-xs font-semibold tracking-wide uppercase mb-6 shadow-sm">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                    {t.hero.badge}
                </div>

                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl mb-6 leading-tight">
                    {t.hero.title_prefix} <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-200">{t.hero.title_highlight}</span>
                </h1>
                
                <p className="mt-4 max-w-2xl mx-auto text-xl text-blue-100 mb-10">
                    {t.hero.desc}
                </p>

                {/* Main Action Bar */}
                <div className="max-w-3xl mx-auto transform transition-all hover:scale-[1.01]">
                    <div className="relative group rounded-2xl shadow-2xl bg-white p-2 flex flex-col sm:flex-row items-center gap-2">
                        <div className="flex-grow flex items-center px-4 py-3 w-full">
                            <svg className="w-6 h-6 text-gray-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <span className="text-gray-500 text-lg">{t.hero.placeholder}</span>
                        </div>
                        <button 
                            onClick={onStart}
                            className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded-xl shadow-lg transition-colors flex items-center justify-center whitespace-nowrap"
                        >
                            {t.hero.cta_button}
                            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                    <div className="mt-3 flex justify-center gap-4 text-sm text-blue-200">
                        {t.hero.tags.map((tag: string, i: number) => (
                            <span key={i} className="flex items-center"><svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg> {tag}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mock Dashboard/Stats Floating Card */}
            <div className="absolute bottom-0 left-0 w-full transform translate-y-1/2 z-30 px-4">
                <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] p-6 md:p-10 border border-gray-100 flex flex-col md:flex-row justify-around divide-y md:divide-y-0 md:divide-x divide-gray-100 relative">
                    <div className="flex flex-col items-center p-4">
                        <span className="text-4xl font-extrabold text-blue-900 mb-1">1,240+</span>
                        <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">{t.hero.stats_detected}</span>
                    </div>
                    <div className="flex flex-col items-center p-4">
                        <span className="text-4xl font-extrabold text-blue-900 mb-1">85,000+</span>
                        <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">{t.hero.stats_users}</span>
                    </div>
                    <div className="flex flex-col items-center p-4">
                         <span className="text-4xl font-extrabold text-green-500 mb-1">24/7</span>
                        <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">{t.hero.stats_ai}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};