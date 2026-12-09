// next.config.js
const { i18n } = require('./next-i18next.config');

/**
 * Security note: no environment variables are exposed through `env` here.
 * Only server-side code (pages/api) reads process.env, and no secret is
 * referenced in this config.
 *
 * @type {import('next').NextConfig} */
const nextConfig = {
    i18n,
    reactStrictMode: true,
    poweredByHeader: false,
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600],
    },
    eslint: {
        dirs: ['pages', 'components', 'lib', 'data'],
    },
    // English is served unprefixed. Collapse `/en/...` onto the canonical URL so
    // search engines never see two addresses for the same English page.
    async redirects() {
        return [
            { source: '/en', destination: '/', permanent: true },
            { source: '/en/:path*', destination: '/:path*', permanent: true },
        ];
    },
    trailingSlash: false,
};

module.exports = nextConfig;
