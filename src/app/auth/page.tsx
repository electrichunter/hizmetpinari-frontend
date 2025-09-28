"use client";

import React, { useState } from 'react';
import axios from 'axios';

// A custom interface to represent the structure of an Axios error.
interface CustomAxiosError extends Error {
    response?: {
        data: {
            detail?: string;
        };
        status: number;
        headers: any;
    };
    request?: any;
    isAxiosError: true;
}

// Custom type guard to check if an error is an Axios error at runtime.
const isAxiosError = (error: unknown): error is CustomAxiosError => {
    return typeof error === 'object' && error !== null && (error as any).isAxiosError === true;
};

// Login form data type
interface LoginData {
    email: string;
    password: string;
}

// Register form data type
interface RegisterData extends LoginData {
    first_name: string;
    last_name: string;
}

// Expected response from the login endpoint
interface LoginResponse {
    access_token: string;
    token_type: string;
}

// --- SVG ICONS ---
const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const EmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
    </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);


const AuthCard: React.FC = () => {
    const [isLogin, setIsLogin] = useState<boolean>(true);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const [loginData, setLoginData] = useState<LoginData>({ email: '', password: '' });
    const [registerData, setRegisterData] = useState<RegisterData>({
        email: '',
        password: '',
        first_name: '',
        last_name: '',
    });

    const toggleCard = () => {
        setIsLogin(!isLogin);
        setError(null);
        setSuccess(null);
    };

    const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    };

    const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const response = await axios.post<LoginResponse>('http://127.0.0.1:8000/api/v1/auth/login', loginData);
            const { access_token } = response.data;
            if (access_token) {
                localStorage.setItem('accessToken', access_token);
                const payload = JSON.parse(atob(access_token.split('.')[1]));
                const userRole = payload.role;

                switch (userRole) {
                    case 'admin': window.location.href = '/admin/dashboard'; break;
                    case 'provider': window.location.href = '/provider/dashboard'; break;
                    case 'customer': window.location.href = '/'; break;
                    default: window.location.href = '/dashboard'; break;
                }
            }
        } catch (error) {
            const errorMessage = isAxiosError(error) && error.response?.data?.detail 
                ? error.response.data.detail 
                : "E-posta veya şifre hatalı.";
            setError(errorMessage);
            console.error('Login failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setLoading(true);
        try {
            const newUser = { ...registerData, role_name: 'customer' };
            await axios.post('http://127.0.0.1:8000/api/v1/auth/register', newUser);
            setSuccess("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...");
            setTimeout(() => {
                setIsLogin(true);
                setSuccess(null);
                setRegisterData({ email: '', password: '', first_name: '', last_name: '' });
            }, 2000);
        } catch (error) {
            const errorMessage = isAxiosError(error) && error.response?.data?.detail
                ? error.response.data.detail
                : "Kayıt işlemi sırasında bir hata oluştu.";
            setError(errorMessage);
            console.error('Registration failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const inputStyles = "w-full pl-10 pr-4 py-3 rounded-lg bg-transparent text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 transition duration-300";

    return (
        <div className="flex justify-center items-center min-h-screen p-4 font-sans">
            <div className="w-full max-w-sm" style={{ perspective: '1000px' }}>
                <div className={`transition-transform duration-700 w-full h-full ${isLogin ? '' : 'rotate-y-180'}`} style={{ transformStyle: 'preserve-3d' }}>
                    {/* Front Side (Login) */}
                    <div className="absolute w-full backface-hidden bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8 border border-white/10">
                        <h2 className="text-white text-center text-3xl font-bold mb-8">Giriş Yap</h2>
                        <form onSubmit={handleLoginSubmit} className="w-full space-y-6">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><EmailIcon /></div>
                                <input type="email" name="email" value={loginData.email} onChange={handleLoginChange} placeholder="E-posta" required className={`${inputStyles} focus:ring-blue-500/50`} />
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><LockIcon /></div>
                                <input type="password" name="password" value={loginData.password} onChange={handleLoginChange} placeholder="Şifre" required className={`${inputStyles} focus:ring-blue-500/50`} />
                            </div>
                            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                            <button type="submit" disabled={loading} className="w-full text-white font-bold py-3 rounded-lg border border-blue-500 hover:bg-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md transform hover:scale-105">
                                {loading ? 'Giriş Yapılıyor...' : 'Giriş'}
                            </button>
                        </form>
                        <button onClick={toggleCard} className="mt-8 text-center w-full text-sm text-blue-300 hover:text-white hover:underline transition-colors">
                            Hesabın yok mu? Üye ol!
                        </button>
                    </div>

                    {/* Back Side (Register) */}
                    <div className="absolute w-full backface-hidden bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8 border border-white/10 rotate-y-180">
                        <h2 className="text-white text-center text-3xl font-bold mb-8">Üye Ol</h2>
                        <form onSubmit={handleRegisterSubmit} className="w-full space-y-4">
                            <div className="flex gap-4">
                                <div className="relative w-1/2">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><UserIcon /></div>
                                    <input type="text" name="first_name" value={registerData.first_name} onChange={handleRegisterChange} placeholder="Ad" required className={`${inputStyles} focus:ring-green-500/50`} />
                                </div>
                                <div className="relative w-1/2">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><UserIcon /></div>
                                    <input type="text" name="last_name" value={registerData.last_name} onChange={handleRegisterChange} placeholder="Soyad" required className={`${inputStyles} focus:ring-green-500/50`} />
                                </div>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><EmailIcon /></div>
                                <input type="email" name="email" value={registerData.email} onChange={handleRegisterChange} placeholder="E-posta" required className={`${inputStyles} focus:ring-green-500/50`} />
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><LockIcon /></div>
                                <input type="password" name="password" value={registerData.password} onChange={handleRegisterChange} placeholder="Şifre" required className={`${inputStyles} focus:ring-green-500/50`} />
                            </div>
                            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                            {success && <p className="text-green-400 text-sm text-center">{success}</p>}
                            <button type="submit" disabled={loading} className="w-full text-white font-bold py-3 rounded-lg border border-green-500 hover:bg-green-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md transform hover:scale-105">
                                {loading ? 'Kayıt Olunuyor...' : 'Kayıt Ol'}
                            </button>
                        </form>
                        <button onClick={toggleCard} className="mt-6 text-center w-full text-sm text-blue-300 hover:text-white hover:underline transition-colors">
                            Zaten hesabın var mı? Giriş yap!
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthCard;

