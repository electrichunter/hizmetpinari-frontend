"use client";

import React, { useState, useEffect } from 'react';
 

// Kullanıcı bilgilerini tutmak için arayüz
interface User {
    email: string;
    role: string;
}

// JWT payload'unun yapısını tanımlayan arayüz
interface TokenPayload {
    sub: string;
    role: string;
    exp: number;
}

// İkonlar
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const DocumentTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const UserCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;


const ProviderDashboard = () => {
    const [user, setUser] = useState<User | null>(null);

     useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            try {
                const payload: TokenPayload = JSON.parse(atob(token.split('.')[1]));
                if (Date.now() < payload.exp * 1000) {
                     if (payload.role === 'provider') {
                        setUser({ email: payload.sub, role: payload.role });
                    } else {
                        window.location.href = '/auth';
                    }
                } else {
                    localStorage.removeItem('accessToken');
                    window.location.href = '/auth';
                }
            } catch (error) {
                console.error("Token hatası:", error);
                localStorage.removeItem('accessToken');
                window.location.href = '/auth';
            }
        } else {
            window.location.href = '/auth';
        }
    }, []);

    if (!user) {
        return <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">Yükleniyor...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
             
            <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <header className="mb-10">
                    <h1 className="text-4xl font-extrabold tracking-tight">Hizmet Sağlayıcı Paneli</h1>
                    <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Hoş geldiniz, <span className="font-semibold text-green-600 dark:text-green-400">{user.email}</span>. İşlerinizi ve tekliflerinizi buradan yönetin.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <a href="/jobs" className="group block p-6 bg-green-600 dark:bg-green-700 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-white">Yeni İlanlara Göz At</h3>
                            <SearchIcon />
                        </div>
                        <p className="mt-2 text-green-100">Müşterilerin oluşturduğu yeni iş ilanlarını keşfedin ve teklif verin.</p>
                    </a>
                    
                    <a href="/provider/offers" className="group block p-6 bg-yellow-500 dark:bg-yellow-600 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-white">Tekliflerim</h3>
                            <DocumentTextIcon />
                        </div>
                        <p className="mt-2 text-yellow-100">Verdiğiniz tekliflerin durumunu takip edin ve yönetin.</p>
                    </a>

                    <a href="/profile" className="group block p-6 bg-purple-600 dark:bg-purple-700 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-white">Profilimi Düzenle</h3>
                            <UserCircleIcon />
                        </div>
                        <p className="mt-2 text-purple-100">Profil bilgilerinizi, portfolyonuzu ve hizmet alanlarınızı güncelleyin.</p>
                    </a>
                </div>
            </main>
        </div>
    );
};

export default ProviderDashboard;
