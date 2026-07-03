/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "assets.cdn.filesafe.space" },
      { protocol: "https", hostname: "vibe.filesafe.space" },
      { protocol: "https", hostname: "farmerimpact.rw" },
      // Allow any HTTPS source (for admin-uploaded URL images)
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
