"use client";

import React, { useState, useEffect } from 'react';

// --- SVG ICONS ---
const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
);
const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);
const BarsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);
const TimesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const UserCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5.52 19c.64-2.2 1.84-3 3.22-3h6.52c1.38 0 2.58.8 3.22 3"/><circle cx="12" cy="10" r="3"/><circle cx="12" cy="12" r="10"/></svg>
);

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

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const theme = localStorage.getItem('theme');
        const isDark = theme === 'dark' || (theme === null && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setDarkMode(isDark);
        document.documentElement.classList.toggle('dark', isDark);

        const token = localStorage.getItem('accessToken');
        if (token) {
            try {
                const payload: TokenPayload = JSON.parse(atob(token.split('.')[1]));
                if (Date.now() < payload.exp * 1000) {
                    setUser({ email: payload.sub, role: payload.role });
                } else {
                    localStorage.removeItem('accessToken');
                }
            } catch (error) {
                console.error("Token hatası:", error);
                localStorage.removeItem('accessToken');
            }
        }
    }, []);

    const toggleDarkMode = () => {
        setDarkMode(prevMode => {
            const newMode = !prevMode;
            localStorage.setItem('theme', newMode ? 'dark' : 'light');
            document.documentElement.classList.toggle('dark', newMode);
            return newMode;
        });
    };
    
    const handleLogout = () => {
        localStorage.removeItem('accessToken');
        setUser(null);
        window.location.href = '/auth';
    };

    // Her rol için menü linklerini tanımlayan bir nesne
    const roleBasedLinks: { [key: string]: { name: string; href: string }[] } = {
        admin: [
            { name: 'Admin Paneli', href: '/admin/dashboard' },
            { name: 'Müşteri Adına İlan Oluştur', href: '/admin/create-job' },
            { name: 'Tüm İlanları Yönet', href: '/admin/jobs' },
            { name: 'Kullanıcı işlemleri', href: '/admin/dashboard/usermanagment' },
        ],
        provider: [
            { name: 'Provider Paneli', href: '/provider/dashboard' },
            { name: 'İlanları Gözat', href: '/jobs' },
            { name: 'Tekliflerim', href: '/provider/offers' },
        ],
        customer: [
            { name: 'Panelim', href: '/dashboard' },
            { name: 'Yeni İlan Oluştur', href: '/create-job' },
            { name: 'İlanlarım', href: '/my-jobs' },
        ],
    };
    
    const baseLinks = [
        { name: 'Anasayfa', href: '/' },
        { name: 'Hakkımızda', href: '/about' },
        { name: 'İletişim', href: '/contact' },
    ];

    const renderProfileMenu = (role: string) => (
        <>
            {(roleBasedLinks[role] || []).map(link => (
                <a key={link.href} href={link.href} className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">{link.name}</a>
            ))}
            <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                Çıkış Yap
            </button>
        </>
    );

    return (
        <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <a href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        Hizmetpınarı
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        {baseLinks.map(link => (
                            <a key={link.name} href={link.href} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                {link.name}
                            </a>
                        ))}
                        {user ? (
                            <div className="relative">
                                <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center space-x-2">
                                    <UserCircleIcon />
                                </button>
                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-800 rounded-lg shadow-xl border dark:border-gray-700 py-2">
                                        <div className="px-4 py-2 border-b dark:border-gray-700">
                                            <p className="text-sm text-gray-800 dark:text-white">Giriş yapıldı:</p>
                                            <p className="font-medium text-sm text-gray-900 dark:text-gray-200 truncate">{user.email}</p>
                                        </div>
                                        {renderProfileMenu(user.role)}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <a href="/auth" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                                Giriş Yap / Kaydol
                            </a>
                        )}
                        <button onClick={toggleDarkMode} className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                            {darkMode ? <SunIcon /> : <MoonIcon />}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                         <button onClick={toggleDarkMode} className="p-2 mr-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                            {darkMode ? <SunIcon /> : <MoonIcon />}
                        </button>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <TimesIcon /> : <BarsIcon />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-white dark:bg-gray-900 border-t dark:border-gray-800">
                    {baseLinks.map(link => (
                       <a key={link.href} href={link.href} className="block py-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">{link.name}</a>
                    ))}
                    <div className="border-t dark:border-gray-700 pt-4 mt-2">
                        {user ? (
                            <div className="space-y-2">
                                <p className="px-2 text-sm font-semibold dark:text-white">{user.email}</p>
                                {/* Role-specific links for mobile */}
                                {(roleBasedLinks[user.role] || []).map(link => (
                                    <a key={link.href} href={link.href} className="block py-2 px-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">{link.name}</a>
                                ))}
                                <button onClick={handleLogout} className="w-full text-left py-2 px-2 text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                                    Çıkış Yap
                                </button>
                            </div>
                        ) : (
                             <a href="/auth" className="block py-2 text-center bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">Giriş Yap / Kaydol</a>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

