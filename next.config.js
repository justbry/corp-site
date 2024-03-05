/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
}

// module.exports = nextConfig

module.exports = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });

    return config;
  },
  async redirects() {
    return [
      {
        source: '/webinar/phone-switch-security',
        destination: 'https://us06web.zoom.us/rec/share/QyLT5TgK6E1TGo_GWkxFcjuFx5LtZZwR8FqWpOogwWGmGSc7NS9zgLoxK5D3tx7g.nhNP8mkoLhF3qxtS?startTime=1671047872000',
        permanent: true,
      },
      {
        source: '/early-access-questionnaire',
        destination: '/secure-your-business',
        permanent: true,
      },
      {
        source: '/call-center-early-access',
        destination: '/secure-your-business',
        permanent: true,
      },
      {
        source: '/call-center',
        destination: '/secure-your-business',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/event',
        destination: '/events/atsi-2023',
        permanent: false,
      },
      {
        source: '/snug',
        destination: '/events/snug-2023',
        permanent: false,
      },
      {
        source: '/atsi',
        destination: '/events/atsi-2023',
        permanent: false,
      },
      {
        source: '/gltsa',
        destination: '/events/gltsa-2023',
        permanent: false,
      },
      {
        source: '/lp/telephone-answering-services-cybersecurity-report',
        destination: 'https://survey.alchemer.com/s3/7736943/The-TAS-State-of-Cybersecurity-2024',
        permanent: false,
      },
    ]
  },
};