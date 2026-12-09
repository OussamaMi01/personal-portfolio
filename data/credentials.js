export const coursework = [
    {
        id: 'python-everybody',
        title: 'Python for Everybody',
        provider: 'University of Michigan',
        status: { en: 'Completed', fr: 'Terminé' },
        statusKey: 'completed',
    },
    {
        id: 'git-github',
        title: 'Introduction to Git and GitHub',
        provider: 'Google',
        status: { en: 'Completed', fr: 'Terminé' },
        statusKey: 'completed',
    },
];

export const certification = {
    id: 'isc2-cc',
    name: 'ISC2 Certified in Cybersecurity (CC)',
    state: { en: 'Training in progress', fr: 'Formation en cours' },
    statusKey: 'in-progress',
    description: {
        en: 'Preparing for the certification examination. Training is in progress and the exam has not yet been taken. No CC certification has been awarded.',
        fr: "Préparation à l'examen de certification. La formation est en cours et l'examen n'a pas encore été passé. Aucune certification CC n'a été obtenue.",
    },
};

export const languages = [
    { id: 'ar', name: { en: 'Arabic', fr: 'Arabe' }, level: { en: 'Native', fr: 'Langue maternelle' } },
    { id: 'en', name: { en: 'English', fr: 'Anglais' }, level: 'B2' },
    { id: 'fr', name: { en: 'French', fr: 'Français' }, level: 'B2' },
];
