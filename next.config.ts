import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "100.69.69.212", "portfolio.ortu.dev"],
  images: {
    // Case-study screenshots change rarely and keep their paths, so Vercel can serve its optimized copies for 31 days
    // instead of re-optimizing every 4 hours. A replaced image under the same path takes up to that long to update.
    minimumCacheTTL: 2678400,
  },
  // The OOTB case study was renamed from its 2026 shop name; keep links to the old slug working.
  async redirects() {
    return [{ source: "/work/ootb26-jastip", destination: "/work/ootb-warehouse-sale", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:file(resume(?:-backend|-full-stack)?\\.pdf)",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        // No CSP yet: Next's inline scripts and next-themes need nonces or
        // 'unsafe-inline', so it needs a production test of its own.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
