'use client';

import { useState } from 'react';
import React from 'react';

// İkon kütüphaneleri kullanılabilir, örneğin lucide-react veya react-icons.
// Bu örnek için basit SVG'ler kullanılmıştır.
const GoogleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="24px"
    height="24px"
    className="mr-2"
  >
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.684,43.864,21.319,43.611,20.083z"
    />
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.648-3.321-11.303-7.961l-6.571,4.819C9.656,39.663,16.318,44,24,44z"
    />
    <path
      fill="#1976D2"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-1.847,0.472-3.601,1.317-5.161l-6.571-4.819C4.655,18.908,4,21.436,4,24c0,11.045,8.955,20,20,20s20-8.955,20-20C44,22.684,43.864,21.319,43.611,20.083z"
    />
  </svg>
);

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(isLogin ? 'Login form verileri:' : 'Signup form verileri:', formData);
    setFormData({
      name: '',
      email: '',
      password: ''
    });
  };

  return (
    <div className="bg-background text-foreground min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card-background rounded-2xl shadow-lg border border-card-border p-8 transition-colors duration-300">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 text-primary">
            {isLogin ? 'Hoş Geldiniz' : 'Hesap Oluşturun'}
          </h1>
          <p className="text-secondary mb-8">
            {isLogin ? 'Devam etmek için giriş yapın.' : 'Başlamak için kaydolun.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Adınız Soyadınız
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 rounded-md bg-background border border-foreground/30 text-foreground transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-secondary-dark"
                placeholder="örn. Emre Yılmaz"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              E-posta Adresiniz
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full h-12 px-4 rounded-md bg-background border border-foreground/30 text-foreground transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-secondary-dark"
              placeholder="örn. emre.yilmaz@hizmetpinari.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              Şifreniz
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full h-12 px-4 rounded-md bg-background border border-foreground/30 text-foreground transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary placeholder-secondary-dark"
              placeholder="En az 8 karakter"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-white rounded-md shadow-sm text-sm font-medium bg-primary text-text-on-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-300"
            >
              {isLogin ? 'Giriş Yap' : 'Kaydol'}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm">
            {isLogin ? "Hesabınız yok mu?" : "Zaten bir hesabınız var mı?"}{' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-semibold text-primary hover:underline transition-colors duration-300"
            >
              {isLogin ? 'Kaydolun' : 'Giriş Yapın'}
            </button>
          </p>
        </div>

        <div className="relative mt-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-card-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-card-background px-2 text-secondary">veya</span>
          </div>
        </div>

        <div className="mt-6">
          <button
            type="button"
            className="w-full flex items-center justify-center py-3 px-4 rounded-md border border-card-border shadow-sm bg-background text-foreground hover:bg-card-background focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-300"
          >
            <GoogleIcon />
            Google ile devam et
          </button>
        </div>
      </div>
    </div>
  );
}
