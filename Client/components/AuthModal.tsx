import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialMode: 'login' | 'register';
    onLoginSuccess: (username: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode, onLoginSuccess }) => {
    const { t } = useLanguage();
    const [mode, setMode] = useState<'login' | 'register'>(initialMode);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (isOpen) {
            setMode(initialMode);
            setError('');
        }
    }, [isOpen, initialMode]);

    useEffect(() => {
        setError('');
    }, [mode]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const accountId = email.toLowerCase().trim();
        
        // Get existing users from localStorage
        const usersStr = localStorage.getItem('deepTruth_users');
        const users = usersStr ? JSON.parse(usersStr) : {};

        if (mode === 'register') {
            // Check if account already exists
            if (accountId === 'adminfenchai' || users[accountId]) {
                setError('Tài khoản đã tồn tại / Account already exists');
                return;
            }

            // Save new user
            const newUser = {
                password: password,
                name: name || accountId.split('@')[0]
            };
            users[accountId] = newUser;
            localStorage.setItem('deepTruth_users', JSON.stringify(users));
            
            onLoginSuccess(newUser.name);
            onClose();
        } else {
            // Login mode
            if (accountId === 'adminfenchai') {
                if (password === '123') {
                    onLoginSuccess('admin');
                    onClose();
                    return;
                } else {
                    setError('Sai mật khẩu / Wrong password');
                    return;
                }
            }

            // Check if user exists
            if (!users[accountId]) {
                setError('Tài khoản không tồn tại / Account not found');
                return;
            }

            // Check password
            if (users[accountId].password !== password) {
                setError('Sai mật khẩu / Wrong password');
                return;
            }

            // Success
            onLoginSuccess(users[accountId].name);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-[70] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                
                <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md w-full">
                    <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                        <div className="text-center mb-6">
                            <h3 className="text-2xl leading-6 font-bold text-gray-900" id="modal-title">
                                {mode === 'login' ? t.auth.login_title : t.auth.register_title}
                            </h3>
                            <p className="mt-2 text-sm text-gray-500">
                                {mode === 'login' 
                                    ? t.auth.login_welcome 
                                    : t.auth.register_welcome}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
                                    {error}
                                </div>
                            )}
                            {mode === 'register' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">{t.auth.name_label}</label>
                                    <input 
                                        type="text" 
                                        required 
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{t.auth.email_label}</label>
                                <input 
                                    type="text" 
                                    required 
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{t.auth.password_label}</label>
                                <input 
                                    type="password" 
                                    required 
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                {mode === 'login' ? t.auth.login_btn : t.auth.register_btn}
                            </button>
                        </form>

                        <div className="mt-6 text-center text-sm">
                            <span className="text-gray-600">
                                {mode === 'login' ? t.auth.no_account : t.auth.have_account}
                            </span>
                            <button 
                                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                                className="font-medium text-blue-600 hover:text-blue-500"
                            >
                                {mode === 'login' ? t.auth.login_now : t.auth.register_now}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};