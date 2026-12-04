const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // BetterAuth lives on the Express server. Proxying /api/auth/* through Next.js keeps the
  // session cookie first-party, so login works on Vercel + Render without third-party cookie issues.
  async rewrites() {
    return [{ source: "/api/auth/:path*", destination: `${API}/api/auth/:path*` }];
  },
};

export default nextConfig;
