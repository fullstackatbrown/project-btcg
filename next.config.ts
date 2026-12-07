import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't auto-generate AGENTS.md / CLAUDE.md when running `next dev`
  agentRules: false,
  images: {
    // Serve AVIF/WebP when the browser supports them: smaller files at the same quality
    formats: ["image/avif", "image/webp"],
    // 75 is the default; 90 is used for large photos like the home page hero
    qualities: [75, 90],

    remotePatterns: [
      { protocol: "https", hostname: "imgix.cosmicjs.com" },
      { protocol: "https", hostname: "cdn.cosmicjs.com" },
    ],
  },
};

export default nextConfig;
