import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <Image
        src="https://placehold.co/128x128/3498db/ffffff?text=HP"
        alt="Hizmet Pınarı Logo"
        width={128}
        height={128}
        className="rounded-full mb-6"
      />
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
        Hizmet Pınarı'na Hoş Geldiniz
      </h1>
      {/* Paragraf rengi, genel tema değişkenine uyum sağlaması için güncellendi. */}
      <p className="text-lg sm:text-xl text-foreground max-w-2xl mb-8">
        Hayatınızı kolaylaştıran, geleceğe yön veren hizmetler sunuyoruz. İşinizi büyütmek, projelerinizi hayata geçirmek veya sadece daha iyi bir yaşam kalitesi elde etmek için buradayız.
      </p>
      <a
        href="/about"
        // Dinamik renk sınıfı `text-text-on-primary` olarak güncellendi.
        className="bg-primary text-text-on-primary font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-primary-dark transition-colors"
      >
        Hizmetlerimizi Keşfedin
      </a>
    </div>
  );
}
