// next-i18next.config.js
const path = require('path');

module.exports = {
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'fr'],
    },
    // English URLs are unprefixed; French URLs use the `/fr` prefix.
    // Both locales share stable path segments, so links never break when the
    // visitor switches language.
    ns: ['common', 'pages'],
    defaultNS: 'common',
    localePath: path.resolve('./public/locales'),
    reloadOnPrerender: process.env.NODE_ENV === 'development',
};
