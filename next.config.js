/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "js", "jsx"],
  // Removed experimental.appDir as it's no longer valid
  // The project uses Pages Router (src/pages/) not App Router (src/app/)
};

module.exports = nextConfig;
