import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  compress: true,
  experimental: { optimizePackageImports: ["lucide-react", "motion", "radix-ui"] },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    // Logo and icon files keep their names when they change, so they are rechecked daily.
    const brand = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    return [
      { source: "/:path*", headers: security },
      { source: "/brand/:path*", headers: brand },
    ];
  },
  async redirects() {
    const r = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "melorite.com" }],
        destination: "https://www.melorite.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          { type: "host", value: "www.melorite.com" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: "https://www.melorite.com/:path*",
        permanent: true,
      },
      r("/why-melorite", "/products"),
      r("/ai", "/products/ai-calling"), r("/ai/:path*", "/products/ai-calling"),
      r("/ai-agents", "/products/ai-calling"), r("/ai-calling", "/products/ai-calling"),
      r("/business-applications", "/products"), r("/business-applications/:path*", "/products"),
      r("/industries", "/products"), r("/industries/:path*", "/products"),
      r("/solutions/hospital", "/products/clinic"), r("/solutions/clinic", "/products/clinic"),
      r("/solutions/real-estate", "/products"), r("/solutions/marketing-agency", "/products"),
      r("/solutions/ecommerce", "/products"), r("/solutions/sales", "/products/crm"),
      r("/solutions", "/products"), r("/solutions/:path*", "/products"),
      r("/products/crm-growth", "/products/crm"),
      r("/products/real-estate-crm", "/products"), r("/products/clinic-management", "/products/clinic"),
      r("/products/agency-management", "/products"), r("/products/ecommerce", "/products"),
      r("/products/:slug(real-estate|agency|commerce)/:path*", "/products"),
      r("/products/:slug(finance|hrms|projects|service|procurement-inventory)", "/products"),
    ];
  },
};

export default nextConfig;
