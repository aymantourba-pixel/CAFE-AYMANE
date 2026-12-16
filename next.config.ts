import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Le site du café est maintenant à la racine : les anciens liens y renvoient.
  // (Chemins exacts seulement : les photos de public/cafe-aymane/ ne sont pas touchées.)
  async redirects() {
    return [
      { source: "/cafe-aymane", destination: "/", permanent: true },
      { source: "/cafe-aymane/credits", destination: "/credits", permanent: true },
    ];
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
