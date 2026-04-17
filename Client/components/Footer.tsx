import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
    onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    const { t } = useLanguage();

    return (
        <footer className="bg-slate-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center mb-4 cursor-pointer" onClick={() => onNavigate('home')}>
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white mr-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            </div>
                            <span className="font-bold text-xl text-white">DeepTruth</span>
                        </div>
                        <div className="text-slate-400 text-sm leading-relaxed space-y-3">
                            <p>{t.footer.desc}</p>
                            <div className="font-bold text-white border-l-2 border-yellow-500 pl-3 py-2 bg-white/5 rounded-r">
                                {t.footer.disclaimer}
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-white">{t.footer.about}</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors text-left">{t.footer.about}</button></li>
                            <li><button onClick={() => onNavigate('team')} className="hover:text-white transition-colors text-left">{t.footer.team}</button></li>
                            <li><button onClick={() => onNavigate('partners')} className="hover:text-white transition-colors text-left">{t.footer.contact}</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-white">{t.footer.support}</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><button onClick={() => onNavigate('report')} className="hover:text-white transition-colors text-left">{t.navbar.report}</button></li>
                            <li><button onClick={() => onNavigate('learn')} className="hover:text-white transition-colors text-left">{t.navbar.learn}</button></li>
                        </ul>
                    </div>
                    <div>
                         <h4 className="font-bold text-lg mb-4 text-white">{t.footer.connect}</h4>
                         <div className="flex space-x-3 mb-4">
                            {/* Facebook */}
                            <a href="#" className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center hover:bg-blue-600 transition-colors text-white font-bold" title="Facebook">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                            </a>
                            {/* Zalo */}
                            <a href="#" className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center hover:bg-blue-500 transition-colors text-white font-bold text-[10px]" title="Zalo">
                                Zalo
                            </a>
                            {/* Email */}
                            <a href="mailto:contact@deeptruth.vn" className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center hover:bg-red-600 transition-colors text-white font-bold" title="Email">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </a>
                         </div>
                    </div>
                </div>
                        <div className="border-t border-slate-800 pt-8 text-center flex flex-col items-center gap-4">
                    <p className="text-xs text-slate-500">
                        &copy; {new Date().getFullYear()} DeepTruth. {t.footer.copyright_intro} <span className="font-bold text-slate-400">AEHH Group</span>. {t.footer.slogan}
                    </p>
                </div>
            </div>
        </footer>
    );
};
