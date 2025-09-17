'use client';

import Image from 'next/image';
import React from 'react';

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Hakkımızda
          </h1>
          <p className="mt-4 text-xl text-secondary">
            Hikayemiz, Misyonumuz ve Vizyonumuz
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Görsel Bölümü */}
          <div className="order-2 md:order-1 bg-card-background p-4 rounded-2xl shadow-lg border border-card-border">
            <Image
              src="https://placehold.co/600x400/007bff/ffffff?text=Hizmetpinari"
              alt="Hizmetpinari Ekibi"
              width={600}
              height={400}
              className="rounded-2xl"
            />
          </div>

          {/* Metin Bölümü */}
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Hizmetpinari'na Hoş Geldiniz
            </h2>
            <p className="text-lg text-foreground mb-4">
              2023 yılında kurulan Hizmetpinari, yenilikçi çözümlerle hizmet sektörüne yeni bir soluk getirmek amacıyla yola çıktı. Müşteri memnuniyetini en üst seviyede tutmayı hedefleyen bir ekip olarak, her zaman en iyi hizmeti sunmak için çalışıyoruz.
            </p>
            <p className="text-lg text-foreground mb-4">
              Misyonumuz, teknolojiyi kullanarak hizmet süreçlerini basitleştirmek ve herkes için daha erişilebilir hale getirmektir. Vizyonumuz ise, sektörde bir lider haline gelerek, sürdürülebilir ve güvenilir bir hizmet ekosistemi oluşturmaktır.
            </p>
            <p className="text-lg text-foreground">
              Her geçen gün büyüyen ve gelişen bir toplulukla, Hizmetpinari olarak geleceğe umutla bakıyoruz.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
