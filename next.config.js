/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configurações básicas
  compress: true,

  // Novo site estático de Bitupitá: a raiz serve public/home.html (imagens em public/assets).
  // Para voltar à página antiga (src/app/page.tsx), remova este bloco.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home.html" },
        // Versões traduzidas, geradas por scripts/i18n/build.py a partir do home.html
        { source: "/en", destination: "/en.html" },
        { source: "/fr", destination: "/fr.html" },
        { source: "/es", destination: "/es.html" },
        { source: "/it", destination: "/it.html" },
      ],
    };
  },

  // Headers para vídeos otimizados
  async headers() {
    return [
      {
        source: "/video/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Accept-Ranges",
            value: "bytes",
          },
          {
            key: "Content-Type",
            value: "video/mp4",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
