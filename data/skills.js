// Skills taxonomy. A technology only belongs to `practical` when a project or
// documented hands-on work supports it.

export const skillGroups = [
    {
        key: 'practical',
        index: '01',
        title: { en: 'Used in projects', fr: 'Utilisés dans des projets' },
        subtitle: {
            en: 'Tools and technologies exercised through the labs and assessments documented on this site.',
            fr: "Outils et technologies pratiqués dans les laboratoires et évaluations documentés sur ce site.",
        },
        items: [
            'Wazuh',
            'Keycloak',
            'Docker',
            'Linux',
            'OWASP ASVS',
            'Burp Suite',
            'Nmap',
            'Python',
            'JavaScript / TypeScript',
            'Node.js / Express',
            'Git / GitHub',
        ],
    },
    {
        key: 'working',
        index: '02',
        title: { en: 'Working knowledge', fr: 'Connaissances opérationnelles' },
        subtitle: {
            en: 'Concepts developed through coursework, reading and applied practice, without claiming production ownership.',
            fr: "Concepts développés par la formation, la lecture et la pratique, sans revendiquer une responsabilité en production.",
        },
        items: [
            'Web application security principles',
            'Authentication and authorization',
            'OAuth 2.0 and OIDC concepts',
            'JWT and RBAC',
            'Vulnerability assessment',
            'Networking fundamentals',
            'REST API development',
            'React / Next.js',
            'MongoDB / PostgreSQL',
        ],
    },
    {
        key: 'learning',
        index: '03',
        title: { en: 'Currently learning', fr: 'En cours d\u2019apprentissage' },
        subtitle: {
            en: 'An explicit roadmap. These are active study areas, not claimed expertise.',
            fr: "Une feuille de route explicite. Ce sont des axes d'étude en cours, et non une expertise revendiquée.",
        },
        items: [
            'Kubernetes security',
            'GitHub Actions and CI/CD',
            'PKCE and token lifecycle hardening',
            'Shuffle SOAR',
            'Advanced detection engineering',
            'Microsoft Security ecosystem',
        ],
    },
];

export const microsoftFocus = {
    title: { en: 'Microsoft Security — Learning Focus', fr: 'Sécurité Microsoft — Axe d\u2019apprentissage' },
    description: {
        en: 'Exploring the Microsoft Security ecosystem to expand my understanding of enterprise identity, endpoint protection and security operations.',
        fr: "Exploration de l'écosystème Microsoft Security pour approfondir ma compréhension de l'identité en entreprise, de la protection des points terminaux et des opérations de sécurité.",
    },
    note: {
        en: 'These topics are study areas. No enterprise deployment or production administration experience is claimed.',
        fr: "Ces sujets sont des axes d'étude. Aucune expérience de déploiement en entreprise ni d'administration en production n'est revendiquée.",
    },
    topics: [
        { name: 'Microsoft Entra ID', status: { en: 'Learning', fr: 'Apprentissage' } },
        { name: 'Microsoft Defender XDR', status: { en: 'Learning', fr: 'Apprentissage' } },
        { name: 'KQL', status: { en: 'Learning', fr: 'Apprentissage' } },
        { name: 'PowerShell for security', status: { en: 'Learning', fr: 'Apprentissage' } },
    ],
};
