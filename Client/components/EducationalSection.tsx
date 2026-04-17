import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const EducationalSection: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="bg-slate-50 pb-24">
            {/* Header Section - Increased padding-top (pt-48) to clear the floating card from Hero */}
            <div className="bg-blue-900 pt-48 pb-20 px-4 sm:px-6 lg:px-8 text-center text-white relative overflow-hidden -mt-1">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                <h1 className="text-3xl font-extrabold sm:text-5xl relative z-10">
                    {t.education.header_title}
                </h1>
                <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto relative z-10 leading-relaxed">
                    {t.education.header_desc}
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
                
                {/* Section 1: What is Deepfake? */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-16 border border-gray-100">
                    <div className="flex flex-col md:flex-row items-center gap-10">
                        <div className="md:w-1/2 relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1633412802994-5c058f151b66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                                alt="AI Technology Concept" 
                                className="relative rounded-xl shadow-lg w-full h-80 object-cover"
                            />
                        </div>
                        <div className="md:w-1/2">
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-bold mb-4">
                                🤖 {t.education.def_badge}
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                                {t.education.def_title}
                            </h2>
                            <div className="space-y-4 text-gray-600 text-lg leading-relaxed text-justify">
                                <p>
                                    {t.education.def_content_1}
                                </p>
                                <p>
                                    {t.education.def_content_2}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 2: Visual Guide (Key Features) */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <span className="text-red-600 font-bold tracking-wider uppercase text-sm">{t.education.signs_header}</span>
                        <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4">{t.education.signs_title}</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                            {t.education.signs_desc}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Card 1: Eyes */}
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
                            <div className="relative h-56 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Unnatural Eyes" />
                                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 m-3 rounded-full shadow-lg">{t.education.sign_1_title}</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{t.education.sign_1_title}</h3>
                                <p className="text-sm text-gray-600 text-justify leading-relaxed">
                                    {t.education.sign_1_desc}
                                </p>
                            </div>
                        </div>

                        {/* Card 2: Mouth */}
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
                            <div className="relative h-56 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Mismatched Lips" />
                                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 m-3 rounded-full shadow-lg">{t.education.sign_2_title}</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{t.education.sign_2_title}</h3>
                                <p className="text-sm text-gray-600 text-justify leading-relaxed">
                                    {t.education.sign_2_desc}
                                </p>
                            </div>
                        </div>

                        {/* Card 3: Skin/Edges */}
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
                            <div className="relative h-56 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Blurry Edges" />
                                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 m-3 rounded-full shadow-lg">{t.education.sign_3_title}</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{t.education.sign_3_title}</h3>
                                <p className="text-sm text-gray-600 text-justify leading-relaxed">
                                    {t.education.sign_3_desc}
                                </p>
                            </div>
                        </div>

                        {/* Card 4: Lighting */}
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
                            <div className="relative h-56 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Unnatural Lighting" />
                                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 m-3 rounded-full shadow-lg">{t.education.sign_4_title}</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{t.education.sign_4_title}</h3>
                                <p className="text-sm text-gray-600 text-justify leading-relaxed">
                                    {t.education.sign_4_desc}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 3: Safety Checklist */}
                <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl shadow-2xl overflow-hidden text-white relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
                    
                    <div className="relative p-8 md:p-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
                            {t.education.rule_title}
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* 3 NOs */}
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                <div className="flex items-center mb-6">
                                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-2xl shadow-lg shadow-red-500/30">⛔</div>
                                    <h3 className="text-2xl font-bold ml-4 text-red-200">3 NOs</h3>
                                </div>
                                <ul className="space-y-6">
                                    <li className="flex">
                                        <span className="font-bold text-red-400 mr-2 text-xl">1.</span>
                                        <div>
                                            <strong className="block text-white text-lg">{t.education.no_1}</strong>
                                            <span className="text-slate-300 text-sm">{t.education.no_1_desc}</span>
                                        </div>
                                    </li>
                                    <li className="flex">
                                        <span className="font-bold text-red-400 mr-2 text-xl">2.</span>
                                        <div>
                                            <strong className="block text-white text-lg">{t.education.no_2}</strong>
                                            <span className="text-slate-300 text-sm">{t.education.no_2_desc}</span>
                                        </div>
                                    </li>
                                    <li className="flex">
                                        <span className="font-bold text-red-400 mr-2 text-xl">3.</span>
                                        <div>
                                            <strong className="block text-white text-lg">{t.education.no_3}</strong>
                                            <span className="text-slate-300 text-sm">{t.education.no_3_desc}</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            {/* 3 DOs */}
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                <div className="flex items-center mb-6">
                                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-2xl shadow-lg shadow-green-500/30">✅</div>
                                    <h3 className="text-2xl font-bold ml-4 text-green-200">3 DOs</h3>
                                </div>
                                <ul className="space-y-6">
                                    <li className="flex">
                                        <span className="font-bold text-green-400 mr-2 text-xl">1.</span>
                                        <div>
                                            <strong className="block text-white text-lg">{t.education.do_1}</strong>
                                            <span className="text-slate-300 text-sm">{t.education.do_1_desc}</span>
                                        </div>
                                    </li>
                                    <li className="flex">
                                        <span className="font-bold text-green-400 mr-2 text-xl">2.</span>
                                        <div>
                                            <strong className="block text-white text-lg">{t.education.do_2}</strong>
                                            <span className="text-slate-300 text-sm">{t.education.do_2_desc}</span>
                                        </div>
                                    </li>
                                    <li className="flex">
                                        <span className="font-bold text-green-400 mr-2 text-xl">3.</span>
                                        <div>
                                            <strong className="block text-white text-lg">{t.education.do_3}</strong>
                                            <span className="text-slate-300 text-sm">{t.education.do_3_desc}</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};