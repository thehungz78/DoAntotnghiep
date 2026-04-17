import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const TeamPage: React.FC = () => {
    const { t } = useLanguage();
    
    // Level 1: Leader
    const leader = {
        name: "Luong The Hung",
        role: t.team.role_leader,
        subRole: t.team.subrole_leader,
        // Icon Não bộ/AI: Thể hiện vai trò kiến trúc sư trưởng và tư duy cốt lõi
        icon: "🧠", 
        color: "blue"
    };

    // Level 2: Vice Leaders
    const viceLeaders = [
        {
            name: "Nguyen Hai Duong",
            role: t.team.role_tech_lead,
            subRole: t.team.subrole_tech_lead,
            // Icon Ổ khóa/Khiên: Thể hiện tính bảo mật và hạ tầng vững chắc
            icon: "🔐",
            color: "cyan"
        },
        {
            name: "Tran Duc Hung",
            role: t.team.role_product,
            subRole: t.team.subrole_product,
            // Icon La bàn: Thể hiện vai trò định hướng, khảo sát và tìm đường đi đúng đắn
            icon: "🧭", 
            color: "purple"
        }
    ];

    return (
        <div className="bg-white">
            {/* Hero Header */}
            <div className="relative bg-slate-900 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-600 blur-3xl opacity-20 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-purple-600 blur-3xl opacity-20"></div>
                </div>
                <div className="relative max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-4">
                        {t.team.title}
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-300">
                        {t.team.subtitle}
                    </p>
                </div>
            </div>

            {/* Organizational Chart Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-b from-white to-slate-50">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-16 text-center uppercase tracking-wider">
                    {t.team.chart_title}
                </h2>

                <div className="flex flex-col items-center">
                    
                    {/* LEVEL 1: LEADER CARD */}
                    <div className="relative z-10 w-full max-w-md mb-4">
                        <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-t-4 border-blue-600 p-8 text-center transform hover:-translate-y-2 transition-transform duration-300 relative pb-10">
                            {/* Avatar Badge */}
                            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-5xl shadow-lg border-4 border-white ring-2 ring-blue-100">
                                    {leader.icon}
                                </div>
                            </div>
                            
                            <div className="mt-12">
                                <h3 className="text-2xl font-bold text-gray-900">{leader.name}</h3>
                                <p className="text-blue-700 font-extrabold mt-2 uppercase tracking-wide text-sm">{leader.role}</p>
                                <p className="text-sm font-medium text-gray-500 mt-2 bg-gray-50 inline-block px-4 py-1 rounded-full border border-gray-100">
                                    {leader.subRole}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CONNECTING LINES DIAGRAM */}
                    <div className="flex flex-col items-center w-full max-w-4xl">
                        {/* Vertical line from leader */}
                        <div className="h-16 w-0.5 bg-gray-300"></div>
                        
                        {/* Horizontal Bridge */}
                        <div className="w-2/3 md:w-1/2 h-0.5 bg-gray-300 relative">
                            {/* Vertical lines connecting to children */}
                            <div className="absolute left-0 top-0 h-10 w-0.5 bg-gray-300"></div>
                            <div className="absolute right-0 top-0 h-10 w-0.5 bg-gray-300"></div>
                            
                            {/* Decorative Nodes on the line */}
                            <div className="absolute left-0 top-0 w-2 h-2 bg-gray-400 rounded-full -ml-[3px] -mt-[3px]"></div>
                            <div className="absolute right-0 top-0 w-2 h-2 bg-gray-400 rounded-full -mr-[3px] -mt-[3px]"></div>
                            <div className="absolute left-1/2 top-0 w-3 h-3 bg-blue-500 rounded-full -ml-[5px] -mt-[4px] border-2 border-white"></div>
                        </div>
                    </div>

                    {/* LEVEL 2: VICE LEADERS GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl px-2 mt-4">
                        {viceLeaders.map((member, index) => (
                            <div key={index} className="flex flex-col items-center">
                                {/* Connector Dot for mobile consistency (hidden on desktop if needed, but good for visual) */}
                                <div className="md:hidden h-8 w-0.5 bg-gray-300 mb-4"></div>

                                <div className={`w-full bg-white rounded-xl shadow-lg border-l-4 ${index === 0 ? 'border-cyan-500' : 'border-purple-500'} p-6 hover:shadow-2xl transition-all duration-300 group`}>
                                    <div className="flex items-center">
                                        <div className={`w-16 h-16 flex-shrink-0 bg-gradient-to-br ${index === 0 ? 'from-cyan-100 to-cyan-50' : 'from-purple-100 to-purple-50'} rounded-2xl flex items-center justify-center text-3xl border border-gray-100 shadow-inner group-hover:scale-110 transition-transform`}>
                                            {member.icon}
                                        </div>
                                        <div className="ml-5">
                                            <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                            <p className={`font-bold text-sm uppercase mt-1 ${index === 0 ? 'text-cyan-600' : 'text-purple-600'}`}>
                                                {member.role}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1 font-medium bg-gray-50 inline-block px-2 py-0.5 rounded border border-gray-100">
                                                {member.subRole}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Project Leadership DNA Section */}
            <div className="bg-slate-900 py-16 text-white border-t border-slate-700">
                <div className="max-w-5xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">{t.team.strategy_title}</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            {t.team.strategy_desc}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative">
                        {/* Decoration Line */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-700 z-0"></div>

                        {/* Pillar 1: AI */}
                        <div className="relative z-10 bg-slate-900 px-4">
                            <div className="w-16 h-16 mx-auto bg-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                                🧠
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-blue-300">{t.team.pillar_1_title}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                {t.team.pillar_1_desc}
                            </p>
                        </div>

                        {/* Pillar 2: Security */}
                        <div className="relative z-10 bg-slate-900 px-4">
                            <div className="w-16 h-16 mx-auto bg-cyan-600 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-[0_0_20px_rgba(8,145,178,0.5)]">
                                🔐
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-cyan-300">{t.team.pillar_2_title}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                {t.team.pillar_2_desc}
                            </p>
                        </div>

                        {/* Pillar 3: Insight */}
                        <div className="relative z-10 bg-slate-900 px-4">
                            <div className="w-16 h-16 mx-auto bg-purple-600 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-[0_0_20px_rgba(147,51,234,0.5)]">
                                🧭
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-purple-300">{t.team.pillar_3_title}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                {t.team.pillar_3_desc}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};