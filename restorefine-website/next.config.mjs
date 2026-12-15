/** @type {import('next').NextConfig} */
const nextConfig = {
  // A small self-contained server for Docker
  output: "standalone",
  // Lets the dev server serve its assets to Cloudflare quick tunnels (Next blocks non-localhost origins in dev)
  allowedDevOrigins: ["*.trycloudflare.com"],
  async redirects() {
    return [
      { source: "/services/restobranding", destination: "/services/brand", permanent: true },
      { source: "/services/restoweb", destination: "/services/performance", permanent: true },
      { source: "/services/restosocial", destination: "/services/content", permanent: true },
      { source: "/services/restoprint", destination: "/services/brand", permanent: true },
      { source: "/services/restomedia", destination: "/services/content", permanent: true },
      { source: "/services/restomerch", destination: "/services/brand", permanent: true },
      { source: "/services/branding", destination: "/services/brand", permanent: true },
      { source: "/services/menu-print", destination: "/services/brand", permanent: true },
      { source: "/services/social-media-management", destination: "/services/content", permanent: true },
      { source: "/services/website", destination: "/services/performance", permanent: true },
      { source: "/services/seo", destination: "/services/performance", permanent: true },
      { source: "/company", destination: "/", permanent: true },
    ];
  },
  images: {
    // Images are converted ahead of time (scripts/convert-images.mjs), never on the server.
    // A custom loader also switches off Next's own converter at /_next/image.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
    ];
  },
};

export default nextConfig;
