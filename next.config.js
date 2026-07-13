/** @type {import('next').NextConfig} */
const nextConfig = {
  // Netlify (ve her türlü statik hosting) üzerinde sorunsuz çalışması için
  // projeyi tamamen statik HTML/CSS/JS olarak export ediyoruz.
  output: "export",
  trailingSlash: true,
  images: {
    // Statik export'ta next/image'ın sunucu taraflı optimizasyon API'si
    // çalışmaz; bu yüzden optimizasyonu kapatıp orijinal görseli kullanıyoruz.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

module.exports = nextConfig;
