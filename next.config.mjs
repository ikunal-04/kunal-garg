/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // One canonical host for SEO: www and the old vercel.app address
    // 301 to the apex domain. Preview deployments keep their own URLs.
    return ['www.kunalgarg.live', 'kunal-garg.vercel.app'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: 'https://kunalgarg.live/:path*',
      permanent: true,
    }));
  },
};

export default nextConfig;
