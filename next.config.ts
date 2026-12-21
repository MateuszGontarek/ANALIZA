import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Adresy sprzed podziału na przedmioty (sama Analiza) → /am1/...
  async redirects() {
    return ["wyklady", "dowody", "fiszki", "teoria", "zadania", "wzory", "metody", "egzamin"].map((p) => ({
      source: `/${p}/:rest*`,
      destination: `/am1/${p}/:rest*`,
      permanent: false,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
