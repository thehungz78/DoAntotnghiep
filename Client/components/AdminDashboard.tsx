import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const AdminDashboard: React.FC = () => {
    const { t } = useLanguage();
    const [activeMenu, setActiveMenu] = useState('overview');

    useEffect(() => {
        // Fetch admin data or perform any setup needed for the dashboard
        console.log('AdminDashboard mounted');
    }, []);

    // Mock data for dashboard
    const stats = [
        { label: 'Total Users', value: '1,245', change: '+12%', isPositive: true },
        { label: 'Scans Performed', value: '8,532', change: '+24%', isPositive: true },
        { label: 'Deepfakes Detected', value: '3,102', change: '+5%', isPositive: false },
        { label: 'Active Reports', value: '45', change: '-2%', isPositive: true },
    ];

    const recentActivity = [
        { id: 1, user: 'john_doe', action: 'Performed Deep Scan', time: '2 mins ago', status: 'Completed' },
        { id: 2, user: 'alice_smith', action: 'Generated Face Swap', time: '15 mins ago', status: 'Completed' },
        { id: 3, user: 'system', action: 'Model Weights Updated', time: '1 hour ago', status: 'Success' },
        { id: 4, user: 'bob_jones', action: 'Submitted Report #402', time: '3 hours ago', status: 'Pending' },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md hidden md:block">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-blue-900">Admin Panel</h2>
                    <p className="text-xs text-gray-500 mt-1">DeepTruth Management</p>
                </div>
                <nav className="p-4 space-y-2">
                    <button 
                        onClick={() => setActiveMenu('overview')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeMenu === 'overview' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                        <span>Overview</span>
                    </button>
                    <button 
                        onClick={() => setActiveMenu('users')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeMenu === 'users' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                        <span>Users</span>
                    </button>
                    <button 
                        onClick={() => setActiveMenu('reports')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeMenu === 'reports' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        <span>Reports</span>
                    </button>
                    <button 
                        onClick={() => setActiveMenu('logs')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeMenu === 'logs' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        <span>System Logs</span>
                    </button>
                    <button 
                        onClick={() => setActiveMenu('settings')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeMenu === 'settings' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <span>Settings</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <div className="max-w-6xl mx-auto">
                    <header className="mb-8 flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeMenu}</h1>
                            <p className="text-gray-500 text-sm mt-1">Welcome back, Admin. Here's what's happening today.</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button className="p-2 bg-white rounded-full shadow-sm text-gray-500 hover:text-blue-600">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                            </button>
                            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-md">
                                A
                            </div>
                        </div>
                    </header>

                    {activeMenu === 'overview' && (
                        <>
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                {stats.map((stat, index) => (
                                    <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                                        <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                                        <div className="flex items-end justify-between">
                                            <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                                            <span className={`text-sm font-medium flex items-center ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                                {stat.isPositive ? (
                                                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                                                ) : (
                                                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>
                                                )}
                                                {stat.change}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Activity Table */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
                                    <button className="text-sm text-blue-600 font-medium hover:text-blue-800">View All</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                                <th className="px-6 py-4 font-medium">User</th>
                                                <th className="px-6 py-4 font-medium">Action</th>
                                                <th className="px-6 py-4 font-medium">Time</th>
                                                <th className="px-6 py-4 font-medium">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 text-sm">
                                            {recentActivity.map((activity) => (
                                                <tr key={activity.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 font-medium text-gray-900">{activity.user}</td>
                                                    <td className="px-6 py-4 text-gray-600">{activity.action}</td>
                                                    <td className="px-6 py-4 text-gray-500">{activity.time}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                            activity.status === 'Completed' || activity.status === 'Success' 
                                                                ? 'bg-green-100 text-green-800' 
                                                                : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                            {activity.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </>
                    )}

                    {activeMenu === 'logs' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                                <h3 className="text-lg font-bold text-gray-900">System Logs</h3>
                                <button 
                                    onClick={() => {
                                        localStorage.removeItem('system_logs');
                                        window.location.reload();
                                    }}
                                    className="text-sm text-red-600 font-medium hover:text-red-800"
                                >
                                    Clear Logs
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-medium">Time</th>
                                            <th className="px-6 py-4 font-medium">Action</th>
                                            <th className="px-6 py-4 font-medium">Details</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-sm">
                                        {(JSON.parse(localStorage.getItem('system_logs') || '[]')).map((log: any, i: number) => (
                                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</td>
                                                <td className="px-6 py-4 font-medium text-gray-900">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                        log.action.includes('ERROR') ? 'bg-red-100 text-red-800' : 
                                                        log.action.includes('SUCCESS') ? 'bg-green-100 text-green-800' : 
                                                        'bg-blue-100 text-blue-800'
                                                    }`}>
                                                        {log.action}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">{log.details}</td>
                                            </tr>
                                        ))}
                                        {(JSON.parse(localStorage.getItem('system_logs') || '[]')).length === 0 && (
                                            <tr>
                                                <td colSpan={3} className="px-6 py-8 text-center text-gray-500">No logs recorded yet. Try analyzing a file.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeMenu !== 'overview' && activeMenu !== 'logs' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2 capitalize">{activeMenu} Module</h3>
                            <p className="text-gray-500 max-w-md mx-auto">This section is currently under construction. Data and management tools for {activeMenu} will appear here.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};
