import type { NextConfig } from "next";

const legacyLocations = ["doylestown", "new-hope", "newtown", "yardley", "langhorne", "southampton", "warrington", "quakertown"];
const exporting = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  devIndicators: false,
  env: { NEXT_PUBLIC_INQUIRY_API_ENABLED: String(!exporting) },
  compress: true,
  ...(exporting ? { output: "export" as const } : {
    async redirects() {
      return [
        ...legacyLocations.map(slug => ({
          source: `/areas-served/${slug}`,
          destination: "https://freedommovers.co/areas-served",
          statusCode: 301 as const,
        })),
        { source: "/:path*", has: [{ type: "host" as const, value: "www\\.freedommovers\\.co" }], destination: "https://freedommovers.co/:path*", permanent: true },
        { source: "/:path*", has: [{ type: "host" as const, value: "freedommovers\\.co" }, { type: "header" as const, key: "x-forwarded-proto", value: "http" }], destination: "https://freedommovers.co/:path*", permanent: true },
      ];
    },
    async headers() {
      return [
        ...["/crm/:path*", "/mailer", "/quote", "/api/:path*"].map(source => ({
          source, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, nosnippet" }],
        })),
        { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      ];
    },
  }),
  images: {
    unoptimized: exporting,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    imageSizes: [32, 48, 64, 96, 128, 160, 256, 300, 384, 480],
    remotePatterns: [{ protocol: "https", hostname: "placeholder.co" }],
  },
};

export default nextConfig;
