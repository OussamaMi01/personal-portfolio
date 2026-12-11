// Central site configuration. Single source of truth for identity, links and contact details.
// Never place secrets here — everything in this file is bundled to the client.

export const site = {
    url: 'https://oussama-missaoui.netlify.app',
    name: 'Oussama Missaoui',
    initials: 'OM',
    email: 'oussama.missaoui.it@gmail.com',
    phone: '+216 23 257 784',
    phoneHref: '+21623257784',
    location: {
        en: 'Sfax, Tunisia',
        fr: 'Sfax, Tunisie',
    },
    availability: {
        en: 'Open to cybersecurity PFE opportunities',
        fr: 'Ouvert aux opportunités de PFE en cybersécurité',
    },
    cv: {
        // The existing PDF at public/files/Oussama_Missaoui_CV.pdf contains claims
        // that cannot be substantiated (years of experience, percentage metrics,
        // freelance delivery). It must be replaced before it is offered publicly.
        // `verified` stays false until a reviewed PDF is published at this path.
        path: '/files/Oussama-Missaoui-CV-EN.pdf',
        language: 'EN',
        verified: false,
    },
    links: {
        github: 'https://github.com/OussamaMi01',
        linkedin: 'https://www.linkedin.com/in/oussama-missaoui-cybersecurity/',
        behance: 'https://www.behance.net/missaououssama',
    },
};

// Route map. English is the unprefixed locale; French adds a `/fr` prefix.
// Path segments stay identical in both locales so a language switch never
// lands on a dead URL, and shared links keep working over time.
export const routes = [
    { key: 'overview', path: '/' },
    { key: 'projects', path: '/projects' },
    { key: 'skills', path: '/skills' },
    { key: 'experience', path: '/experience' },
    { key: 'credentials', path: '/credentials' },
    { key: 'about', path: '/about' },
    { key: 'creative', path: '/creative' },
    { key: 'contact', path: '/contact' },
];

export const primaryNavKeys = [
    'overview',
    'projects',
    'skills',
    'experience',
    'credentials',
    'about',
    'contact',
];

// Maps a canonical (English) route to its public path for a locale.
export function routePath(key, locale) {
    const route = routes.find((item) => item.key === key);
    const base = route ? route.path : '/';
    if (locale !== 'fr') return base;
    return base === '/' ? '/fr' : `/fr${base}`;
}
