import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const PartnersPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="bg-white">
            {/* Header */}
            <div className="bg-slate-900 py-16 px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
                    {t.partners.title}
                </h1>
                <p className="mt-4 text-xl text-slate-300 max-w-2xl mx-auto">
                    {t.partners.subtitle}
                </p>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                
                <div className="bg-slate-50 rounded-2xl p-10 border border-dashed border-slate-300">
                    <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-md">
                        🤝
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        {t.partners.invite_title}
                    </h2>
                    
                    <p className="text-gray-600 mb-8 max-w-lg mx-auto leading-relaxed">
                        {t.partners.invite_desc}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-2xl mx-auto mb-12">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3 text-lg font-bold">1</div>
                            <h3 className="font-bold text-gray-900 mb-2">{t.partners.benefit_title}</h3>
                            <ul className="text-sm text-gray-600 space-y-2">
                                <li className="flex items-start"><span className="mr-2 text-blue-500">•</span>{t.partners.benefit_1}</li>
                                <li className="flex items-start"><span className="mr-2 text-blue-500">•</span>{t.partners.benefit_2}</li>
                                <li className="flex items-start"><span className="mr-2 text-blue-500">•</span>{t.partners.benefit_3}</li>
                            </ul>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mb-3 text-lg font-bold">2</div>
                            <h3 className="font-bold text-gray-900 mb-2">{t.partners.collab_title}</h3>
                            <ul className="text-sm text-gray-600 space-y-2">
                                <li className="flex items-start"><span className="mr-2 text-orange-500">•</span>{t.partners.collab_1}</li>
                                <li className="flex items-start"><span className="mr-2 text-orange-500">•</span>{t.partners.collab_2}</li>
                                <li className="flex items-start"><span className="mr-2 text-orange-500">•</span>{t.partners.collab_3}</li>
                            </ul>
                        </div>
                    </div>

                    <div className="inline-block bg-white border border-gray-200 rounded-2xl px-8 py-8 shadow-xl max-w-md w-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                        <h3 className="text-xl font-bold text-gray-800 mb-6">{t.partners.contact_title}</h3>
                        
                        <div className="space-y-4">
                            {/* Facebook Button */}
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center w-full px-4 py-3 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
                                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                </div>
                                <div className="text-left">
                                    <span className="block text-xs text-gray-500 font-semibold uppercase">{t.partners.contact_fb}</span>
                                    <span className="font-bold text-gray-900 group-hover:text-blue-600">DeepTruth Vietnam</span>
                                </div>
                            </a>

                            {/* Zalo Button */}
                            <a href="https://zalo.me/0383046080" target="_blank" rel="noopener noreferrer" className="flex items-center w-full px-4 py-3 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
                                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform font-bold text-sm">
                                    Zalo
                                </div>
                                <div className="text-left">
                                    <span className="block text-xs text-gray-500 font-semibold uppercase">{t.partners.contact_zalo}</span>
                                    <span className="font-bold text-gray-900 group-hover:text-blue-600">038.304.6080</span>
                                </div>
                            </a>

                            {/* Email Button */}
                            <a href="mailto:contact@deeptruth.vn" className="flex items-center w-full px-4 py-3 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
                                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div className="text-left">
                                    <span className="block text-xs text-gray-500 font-semibold uppercase">{t.partners.contact_email}</span>
                                    <span className="font-bold text-gray-900 group-hover:text-red-600">contact@deeptruth.vn</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};