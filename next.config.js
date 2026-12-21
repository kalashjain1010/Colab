/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/About", destination: "/", permanent: false },
      { source: "/profile/:id", destination: "/Projects", permanent: false },
    ];
  },
};

module.exports = nextConfig;
