'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Temayı localStorage'dan oku. Yoksa sistem tercihini kullan.
    const theme = localStorage.getItem('theme');
    const isDark = theme === 'dark' || (theme === null && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const menuLinks = [
    { name: 'Anasayfa', href: '/' },
    { name: 'Hakkımızda', href: '/about' },
    { name: 'Giriş Yap / Kaydol', href: '/auth' },
    { name: 'İletişim', href: '/contact' },
  ];

  return (
    <nav className="bg-background text-foreground shadow-lg dark:shadow-sm dark:shadow-primary/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold text-primary hover:text-primary/80 transition-colors">
              Hizmetpınarı
            </Link>
          </div>
          
          {/* Masaüstü Menüsü */}
          <div className="hidden md:flex items-center space-x-4">
            {menuLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-foreground hover:text-primary px-3 py-2 rounded-md font-medium transition-colors">
                {link.name}
              </Link>
            ))}
            <button onClick={toggleDarkMode} className="p-2 rounded-md text-foreground hover:bg-primary/20 dark:hover:bg-primary/20 transition-colors" aria-label="Temayı Değiştir">
              {darkMode ? <FaSun className="text-accent" size={20} /> : <FaMoon size={20} />}
            </button>
          </div>

          {/* Mobil Menü Butonları */}
          <div className="flex items-center md:hidden">
            <button onClick={toggleDarkMode} className="p-2 rounded-md text-foreground hover:bg-primary/20 dark:hover:bg-primary/20 transition-colors" aria-label="Temayı Değiştir">
              {darkMode ? <FaSun className="text-accent" size={20} /> : <FaMoon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-foreground hover:bg-primary/20 dark:hover:bg-primary/20 transition-colors ml-2"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Mobil Menüyü Aç/Kapat"
            >
              {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobil Menü İçeriği */}
      <div id="mobile-menu" className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {menuLinks.map((link) => (
            <Link key={link.name} href={link.href} className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-primary/10 transition-colors">
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
