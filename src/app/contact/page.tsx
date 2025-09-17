'use client';

import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import React from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form verileri:', formData);
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <div className="bg-background text-foreground min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Bizimle İletişime Geçin
          </h1>
          <p className="mt-4 text-xl text-secondary">
            Sorularınız mı var? Bir projeniz mi var? Sizinle konuşmaktan mutluluk duyarız.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* İletişim Bilgileri Bölümü */}
          <div className="bg-card-background text-foreground rounded-2xl shadow-lg overflow-hidden p-8 flex flex-col justify-center border border-card-border">
            <h2 className="text-2xl font-bold text-primary mb-4">İletişim Bilgileri</h2>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <FaMapMarkerAlt className="text-accent h-6 w-6" />
                <p>
                  123 Hizmetpınarı Caddesi, <br />
                  Servis Mah. No: 456 <br />
                  İstanbul, Türkiye
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <FaPhone className="text-accent h-6 w-6" />
                <p>+90 555 123 45 67</p>
              </div>
              <div className="flex items-center space-x-4">
                <FaEnvelope className="text-accent h-6 w-6" />
                <p>iletisim@hizmetpinari.com</p>
              </div>
            </div>
          </div>

          {/* İletişim Formu Bölümü */}
          <div className="bg-card-background text-foreground rounded-2xl shadow-lg overflow-hidden p-8 border border-card-border">
            <h2 className="text-2xl font-bold text-primary mb-6">Bize Mesaj Gönderin</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">
                  Adınız Soyadınız
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-2 border-foreground/30 bg-background text-foreground shadow-sm focus:border-green-500 focus:ring-green-500 transition-colors h-12"
                  placeholder="örn. Emre Yılmaz"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium">
                  E-posta Adresiniz
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-2 border-foreground/30 bg-background text-foreground shadow-sm focus:border-green-500 focus:ring-green-500 transition-colors h-12"
                  placeholder="örn. emre.yilmaz@hizmetpinari.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium">
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-2 border-foreground/30 bg-background text-foreground shadow-sm focus:border-green-500 focus:ring-green-500 transition-colors"
                  placeholder="örn. Projenizle ilgili bilgi almak istiyorum."
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium bg-primary text-text-on-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
                >
                  Gönder
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
