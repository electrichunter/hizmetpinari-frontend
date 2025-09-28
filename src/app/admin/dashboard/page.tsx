"use client";

import React, { useState, useEffect } from 'react';

// JWT payload'unun yapısını tanımlayan arayüz
interface TokenPayload {
    sub: string; // Genellikle e-posta adresi
    role: string;
    exp: number;
}

// Kullanıcı bilgilerini tutmak için arayüz
interface User {
    email: string;
    role: string;
}

const Dashboard: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Sayfa yüklendiğinde localStorage'dan token'ı al
        const token = localStorage.getItem('accessToken');

        if (token) {
            try {
                // Token'ı decode et ve kullanıcı bilgilerini state'e ata
                const payload: TokenPayload = JSON.parse(atob(token.split('.')[1]));

                // Token'ın süresinin dolup dolmadığını kontrol et
                const isExpired = Date.now() >= payload.exp * 1000;
                if (isExpired) {
                    console.error("Token süresi dolmuş.");
                    handleLogout();
                } else {
                    setUser({ email: payload.sub, role: payload.role });
                }
            } catch (error) {
                console.error("Token decode edilirken hata oluştu:", error);
                // Hatalı token durumunda kullanıcıyı login sayfasına yönlendir
                handleLogout();
            }
        } else {
            // Token yoksa doğrudan login sayfasına yönlendir
            window.location.href = '/auth';
        }

        setLoading(false);
    }, []);

    // Çıkış yapma fonksiyonu
    const handleLogout = () => {
        // Token'ı localStorage'dan kaldır ve login sayfasına yönlendir
        localStorage.removeItem('accessToken');
        window.location.href = '/auth';
    };

    // Yükleme sırasında veya kullanıcı bilgisi yoksa gösterilecek içerik
    if (loading || !user) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
                <p>Yükleniyor...</p>
            </div>
        );
    }

    // Kullanıcı bilgileri yüklendiğinde gösterilecek dashboard
    return (
        <div className="min-h-screen bg-gray-900 text-white p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl font-bold">Kullanıcı Paneli</h1>
                    <button
                        onClick={handleLogout}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
                    >
                        Çıkış Yap
                    </button>
                </header>

                <main className="bg-gray-800/50 p-8 rounded-2xl shadow-lg border border-white/10">
                    <h2 className="text-2xl font-semibold mb-4">Hoş Geldiniz!</h2>
                    <p className="text-lg text-gray-300">
                        Bu sizin kişisel paneliniz. Burada hesap bilgilerinizi görebilir ve yönetebilirsiniz.
                    </p>
                    
                    <div className="mt-8 pt-6 border-t border-white/20">
                        <h3 className="text-xl font-semibold mb-4">Hesap Detayları</h3>
                        <div className="space-y-3">
                            <p><strong>E-posta:</strong> <span className="text-blue-300">{user.email}</span></p>
                            <p><strong>Kullanıcı Rolü:</strong> <span className="bg-green-500/20 text-green-300 py-1 px-3 rounded-full text-sm font-medium capitalize">{user.role}</span></p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
