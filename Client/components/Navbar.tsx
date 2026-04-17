import React, { useState, useEffect } from 'react';
import { NavItem } from '../types';
import { AuthModal } from './AuthModal';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
    activeTab: string;
    setActiveTab: (id: string) => void;
    user: string | null;
    setUser: (user: string | null) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, user, setUser }) => {
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
    const { language, setLanguage, t } = useLanguage();

    // Reconstruct navItems inside component to use translation
    const navItems: NavItem[] = [
        { id: 'home', label: t.navbar.home, icon: null },
        { id: 'detect', label: t.navbar.detect, icon: null },
        { id: 'live-detect', label: t.navbar.live_detect, icon: null },
        { id: 'generate', label: t.navbar.generate, icon: null },
        { id: 'report', label: t.navbar.report, icon: null },
        { id: 'history', label: t.navbar.history, icon: null },
        { id: 'learn', label: t.navbar.learn, icon: null },
        ...(user === 'admin' ? [{ id: 'admin', label: t.navbar.admin, icon: null }] : []),
    ];

    const openAuth = (mode: 'login' | 'register') => {
        setAuthMode(mode);
        setIsAuthOpen(true);
    };

    const handleLoginSuccess = (username: string) => {
        setUser(username);
    };

    const handleLogout = () => {
        setUser(null);
        if (activeTab === 'admin') {
            setActiveTab('home');
        }
    };

    return (
        <>
            <nav className="sticky top-0 z-50 bg-white shadow-md font-sans">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        {/* Logo Area */}
                        <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
                            <div className="flex-shrink-0 flex items-center gap-2">
                                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-2xl tracking-tight text-blue-900 leading-none">
                                        Deep<span className="text-blue-600">Truth</span>
                                    </span>
                                    <span className="text-xs text-gray-500 font-medium tracking-wide uppercase">{t.navbar.slogan}</span>
                                </div>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-4 h-full items-center">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors ${
                                        activeTab === item.id
                                            ? 'text-blue-600 font-bold'
                                            : 'text-gray-600 hover:text-blue-500'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        {/* Right Side: Language & Auth */}
                        <div className="hidden md:flex items-center space-x-3">
                            
                            {/* Language Toggle with Flags */}
                            <div className="flex bg-gray-100 rounded-full p-1 mr-2">
                                <button 
                                    onClick={() => setLanguage('en')}
                                    className={`flex items-center px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'en' ? 'bg-white shadow text-blue-800' : 'text-gray-500 hover:text-gray-700'}`}
                                >
                                    <img src="https://flagcdn.com/w20/us.png" srcSet="https://flagcdn.com/w40/us.png 2x" width="16" height="12" alt="US" className="mr-1.5 rounded-sm object-cover" />
                                    EN
                                </button>
                                <button 
                                    onClick={() => setLanguage('vi')}
                                    className={`flex items-center px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'vi' ? 'bg-white shadow text-red-800' : 'text-gray-500 hover:text-gray-700'}`}
                                >
                                    <img src="https://flagcdn.com/w20/vn.png" srcSet="https://flagcdn.com/w40/vn.png 2x" width="16" height="12" alt="VN" className="mr-1.5 rounded-sm object-cover" />
                                    VI
                                </button>
                            </div>

                            {user ? (
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                            {user.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">{t.navbar.hello}, {user}</span>
                                    </div>
                                    <button 
                                        onClick={handleLogout}
                                        className="text-sm text-gray-500 hover:text-red-500 transition-colors"
                                    >
                                        {t.navbar.logout}
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <button 
                                        onClick={() => openAuth('login')}
                                        className="text-gray-600 hover:text-blue-600 font-medium text-sm px-3 py-2"
                                    >
                                        {t.navbar.login}
                                    </button>
                                    <button 
                                        onClick={() => openAuth('register')}
                                        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-bold text-sm shadow-md transition-transform transform hover:-translate-y-0.5 flex items-center gap-2"
                                    >
                                        {t.navbar.register}
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex items-center md:hidden">
                            <div className="flex bg-gray-100 rounded-full p-1 mr-3">
                                <button onClick={() => setLanguage('en')} className={`px-2 h-7 rounded-full flex items-center justify-center transition-all ${language === 'en' ? 'bg-white shadow' : 'text-gray-500 grayscale opacity-70'}`}>
                                    <img src="https://flagcdn.com/w20/us.png" width="20" height="15" alt="EN" className="rounded-sm" />
                                </button>
                                <button onClick={() => setLanguage('vi')} className={`px-2 h-7 rounded-full flex items-center justify-center transition-all ${language === 'vi' ? 'bg-white shadow' : 'text-gray-500 grayscale opacity-70'}`}>
                                    <img src="https://flagcdn.com/w20/vn.png" width="20" height="15" alt="VI" className="rounded-sm" />
                                </button>
                            </div>
                           <button className="p-2 rounded-md text-gray-400 hover:text-gray-500 focus:outline-none">
                             <svg className="h-8 w-8 text-blue-900" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                           </button>
                        </div>
                    </div>
                </div>
                
                {/* Simple Mobile Menu Strip */}
                <div className="md:hidden bg-blue-50 border-t border-blue-100 overflow-x-auto whitespace-nowrap px-4 py-2 flex gap-4">
                     {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`text-sm font-medium px-3 py-1 rounded-full ${
                                activeTab === item.id ? 'bg-blue-600 text-white' : 'text-blue-800 bg-white border border-blue-100'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </nav>

            <AuthModal 
                isOpen={isAuthOpen} 
                onClose={() => setIsAuthOpen(false)} 
                initialMode={authMode}
                onLoginSuccess={handleLoginSuccess}
            />
        </>
    );
};
