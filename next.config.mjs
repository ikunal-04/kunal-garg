/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // One canonical host for SEO: send www to the apex domain with a 301.
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.kunalgarg.live' }],
        destination: 'https://kunalgarg.live/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
