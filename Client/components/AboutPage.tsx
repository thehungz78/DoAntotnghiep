import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const AboutPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="bg-white">
            {/* Header Section */}
            <div className="relative bg-slate-900 py-24 px-4 sm:px-6 lg:px-8">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-transparent to-slate-900 opacity-90"></div>
                </div>
                <div className="relative max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {t.about.title} <span className="text-blue-500">{t.about.title_highlight}</span>
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-xl text-slate-300">
                        {t.about.subtitle}
                    </p>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
                
                {/* 1. Narrative */}
                <section className="prose prose-lg max-w-none text-gray-600">
                    <div className="flex items-center mb-8">
                        <div className="w-16 h-1 bg-blue-600 mr-4"></div>
                        <h2 className="text-3xl font-bold text-gray-900 m-0">{t.about.origin_title}</h2>
                    </div>
                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                        <p className="mb-4 text-justify">
                            {t.about.origin_content_1}
                        </p>
                        <p className="font-medium text-slate-800 text-justify">
                            {t.about.origin_content_2}
                        </p>
                    </div>
                </section>

                {/* 2. Real Cases */}
                <section>
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900">{t.about.alert_title}</h2>
                        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
                            {t.about.alert_desc}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* News Card 1 */}
                        <a 
                            href="https://edition.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk/index.html" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block h-full flex flex-col"
                        >
                            <div className="h-48 bg-gray-200 relative overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Finance Scam" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                                    <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                                        {t.about.news_1_title}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-4 text-justify">
                                        {t.about.news_1_desc}
                                    </p>
                                </div>
                                <div className="flex justify-between items-center border-t pt-3 mt-2">
                                    <span className="text-xs font-bold text-gray-500 uppercase">{t.about.news_1_source}</span>
                                    <span className="text-xs text-blue-500 font-medium flex items-center">{t.about.news_1_link} <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></span>
                                </div>
                            </div>
                        </a>

                        {/* News Card 2 */}
                        <a 
                            href="https://vtv.vn/cong-nghe/canh-bao-hinh-thuc-lua-dao-bang-cuoc-goi-video-deepfake-20230713113945486.htm" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block h-full flex flex-col"
                        >
                            <div className="h-48 bg-gray-200 relative overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Family Scam" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                                    <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                                        {t.about.news_2_title}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-4 text-justify">
                                        {t.about.news_2_desc}
                                    </p>
                                </div>
                                <div className="flex justify-between items-center border-t pt-3 mt-2">
                                    <span className="text-xs font-bold text-gray-500 uppercase">{t.about.news_2_source}</span>
                                    <span className="text-xs text-blue-500 font-medium flex items-center">{t.about.news_2_link} <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></span>
                                </div>
                            </div>
                        </a>

                        {/* News Card 3 */}
                        <a 
                            href="https://baochinhphu.vn/bao-dong-nan-ghep-anh-nhay-cam-vao-clip-de-tong-tien-102230609101725514.htm" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block h-full flex flex-col"
                        >
                            <div className="h-48 bg-gray-200 relative overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1555421689-d68471e189f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Defamation" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                                    <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                                        {t.about.news_3_title}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-4 text-justify">
                                        {t.about.news_3_desc}
                                    </p>
                                </div>
                                <div className="flex justify-between items-center border-t pt-3 mt-2">
                                    <span className="text-xs font-bold text-gray-500 uppercase">{t.about.news_3_source}</span>
                                    <span className="text-xs text-blue-500 font-medium flex items-center">{t.about.news_3_link} <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></span>
                                </div>
                            </div>
                        </a>
                    </div>
                </section>

                {/* 3. Why Persist */}
                <section className="relative rounded-3xl overflow-hidden bg-slate-900 text-white border border-slate-700">
                     <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                    <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/3">
                            <div className="text-6xl mb-4">🔥</div>
                            <h2 className="text-3xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                                {t.about.why_title}
                            </h2>
                            <p className="mt-4 text-blue-200 font-medium">
                                {t.about.why_quote}
                            </p>
                        </div>
                        <div className="md:w-2/3 space-y-6 text-slate-300 text-lg leading-relaxed text-justify">
                            <p>
                                {t.about.why_content_1}
                            </p>
                            <p>
                                {t.about.why_content_2}
                            </p>
                            <p>
                                {t.about.why_content_3}
                            </p>
                            <div className="pt-4">
                                <span className="inline-block border-b-2 border-orange-500 pb-1 text-white font-bold">
                                    {t.about.why_footer}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. Responsibilities */}
                <section>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.about.resp_title}</h2>
                        <p className="text-lg text-gray-500 max-w-3xl mx-auto">
                           {t.about.resp_desc}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Card 1 */}
                        <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-blue-600 hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6 text-2xl">
                                🛡️
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{t.about.resp_1_title}</h3>
                            <p className="text-gray-600 text-justify text-sm leading-relaxed">
                                {t.about.resp_1_desc}
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-orange-500 hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-6 text-2xl">
                                🧠
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{t.about.resp_2_title}</h3>
                            <p className="text-gray-600 text-justify text-sm leading-relaxed">
                                {t.about.resp_2_desc}
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-green-600 hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 text-2xl">
                                🤝
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{t.about.resp_3_title}</h3>
                            <p className="text-gray-600 text-justify text-sm leading-relaxed">
                                {t.about.resp_3_desc}
                            </p>
                        </div>
                    </div>
                </section>

                 {/* Team Info Minimal */}
                 <section className="text-center pt-10 border-t border-gray-100">
                     <p className="text-gray-500 italic">
                         {t.about.team_credit}
                     </p>
                </section>
            </div>
        </div>
    );
};