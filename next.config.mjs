/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Hostinger Node.js apps run Next.js in server mode and also inject this
  // setting. Keep it as a plain object export so Hostinger can merge config.
  output: "standalone",
};

export default nextConfig;
