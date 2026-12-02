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
      { source: "/services/branding", destination: "/services/brand", permanent: true },
      { source: "/services/menu-print", destination: "/services/brand", permanent: true },
      { source: "/services/social-media-management", destination: "/services/content", permanent: true },
      { source: "/services/website", destination: "/services/performance", permanent: true },
      { source: "/services/seo", destination: "/services/performance", permanent: true },
      { source: "/company", destination: "/", permanent: true },
    ];
  },
  images: {
    // Visitors get the smallest format their browser supports
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        hostname: "images.ctfassets.net",
      },
      {
        protocol: "https",
        hostname: "logo.clearbit.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
