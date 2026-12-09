export const owasp = {
    slug: 'owasp-asvs-security-audit',
    order: 3,
    featured: true,
    status: 'in-progress',
    title: {
        en: 'OWASP ASVS Security Audit',
        fr: 'Audit de sécurité OWASP ASVS',
    },
    category: {
        en: 'Application Security · Security Assessment',
        fr: 'Sécurité applicative · Évaluation de sécurité',
    },
    badge: {
        en: 'Assessment evidence',
        fr: "Éléments d'évaluation",
    },
    wordmark: 'OWASP ASVS',
    accent: 'amber',
    summary: {
        en: 'A structured web application security assessment based on OWASP ASVS, focused on identifying weaknesses and documenting remediation priorities.',
        fr: "Une évaluation structurée de la sécurité d'une application web fondée sur OWASP ASVS, centrée sur l'identification des faiblesses et la documentation des priorités de remédiation.",
    },
    technologies: ['OWASP ASVS', 'Burp Suite', 'Nmap', 'Web security'],
    overview: {
        en: 'A web application was reviewed against OWASP ASVS requirements. Findings were logged in a register, prioritised through a risk matrix, and translated into a remediation plan. Remediation and retesting are tracked per finding — not as a single completed status.',
        fr: "Une application web a été évaluée au regard des exigences OWASP ASVS. Les constats ont été consignés dans un registre, priorisés à l'aide d'une matrice de risques, puis traduits en un plan de remédiation. La remédiation et les nouveaux tests sont suivis constat par constat — et non par un statut global « terminé ».",
    },
    objectives: {
        en: [
            'Assess the application against OWASP ASVS requirements.',
            'Record at least ten findings with enough detail to reproduce and prioritise them.',
            'Score findings through a risk matrix rather than a flat list.',
            'Produce a remediation plan ordered by risk.',
            'Track remediation and retest status separately for every finding.',
        ],
        fr: [
            "Évaluer l'application au regard des exigences OWASP ASVS.",
            "Consigner au moins dix constats avec suffisamment de détail pour les reproduire et les prioriser.",
            'Évaluer les constats au moyen d\'une matrice de risques plutôt qu\'une liste plate.',
            'Produire un plan de remédiation ordonné par risque.',
            'Suivre séparément le statut de remédiation et de nouveau test pour chaque constat.',
        ],
    },
    architecture: {
        en: 'Assessment workflow: scope definition, ASVS-based review with manual testing and supporting tooling, findings register, risk scoring matrix, remediation plan, then retest of remediated items.',
        fr: "Déroulé de l'évaluation : définition du périmètre, revue fondée sur ASVS avec tests manuels et outils complémentaires, registre des constats, matrice de cotation des risques, plan de remédiation, puis nouveau test des éléments corrigés.",
    },
    implementation: {
        en: [
            'Findings register documenting more than ten issues with evidence and affected components.',
            'Risk matrix used to rank findings by likelihood and impact.',
            'Prioritised remediation plan grouped by severity.',
            'Remediation status and retest status recorded separately for each finding.',
        ],
        fr: [
            "Registre des constats documentant plus de dix problèmes, avec preuves et composants concernés.",
            'Matrice de risques utilisée pour classer les constats selon la vraisemblance et l\'impact.',
            'Plan de remédiation priorisé et regroupé par gravité.',
            'Statut de remédiation et statut de nouveau test consignés séparément pour chaque constat.',
        ],
    },
    evidence: [
        {
            title: { en: 'Documented findings register', fr: 'Registre de constats documenté' },
            description: {
                en: 'More than ten findings were recorded with description, affected area and supporting detail.',
                fr: "Plus de dix constats ont été consignés avec description, zone concernée et éléments justificatifs.",
            },
            status: 'implemented',
            proof: { en: '10+ documented findings', fr: 'Plus de 10 constats documentés' },
        },
        {
            title: { en: 'Risk matrix', fr: 'Matrice de risques' },
            description: {
                en: 'Findings are scored for likelihood and impact to establish remediation order.',
                fr: "Les constats sont cotés selon la vraisemblance et l'impact afin d'établir l'ordre de remédiation.",
            },
            status: 'implemented',
            proof: { en: 'Likelihood × impact scoring', fr: 'Cotation vraisemblance × impact' },
        },
        {
            title: { en: 'Prioritised remediation plan', fr: 'Plan de remédiation priorisé' },
            description: {
                en: 'Each finding carries a recommended remediation and a priority derived from the matrix.',
                fr: "Chaque constat comporte une remédiation recommandée et une priorité issue de la matrice.",
            },
            status: 'implemented',
            proof: { en: 'Remediation plan document', fr: 'Document de plan de remédiation' },
        },
        {
            title: { en: 'Implemented remediations', fr: 'Remédiations mises en œuvre' },
            description: {
                en: 'Fixes are recorded per finding. The register distinguishes findings with an implemented remediation from those still open.',
                fr: "Les corrections sont consignées constat par constat. Le registre distingue les constats dont la remédiation est mise en œuvre de ceux encore ouverts.",
            },
            status: 'in-progress',
            proof: { en: 'Partial coverage', fr: 'Couverture partielle' },
        },
        {
            title: { en: 'Retested findings', fr: 'Constats re-testés' },
            description: {
                en: 'A retest result is recorded only where a remediation was validated after implementation. Not every finding has been retested.',
                fr: "Un résultat de nouveau test n'est consigné que lorsqu'une remédiation a été validée après mise en œuvre. Tous les constats n'ont pas été re-testés.",
            },
            status: 'in-progress',
            proof: { en: 'Validation per finding', fr: 'Validation constat par constat' },
        },
    ],
    limitations: {
        en: [
            'Not every finding has been remediated.',
            'Not every remediated finding has been retested.',
            'The assessment covers the scope defined in the report, not the entire attack surface.',
        ],
        fr: [
            "Tous les constats n'ont pas été corrigés.",
            "Tous les constats corrigés n'ont pas été re-testés.",
            "L'évaluation couvre le périmètre défini dans le rapport, et non la totalité de la surface d'attaque.",
        ],
    },
    nextSteps: {
        en: [
            'Complete remediations for the remaining high-severity findings.',
            'Retest each implemented remediation and update its status in the register.',
            'Publish a summary of the methodology without exposing vulnerable system details.',
        ],
        fr: [
            "Achever les remédiations des constats de gravité élevée restants.",
            'Re-tester chaque remédiation mise en œuvre et mettre à jour son statut dans le registre.',
            "Publier un résumé de la méthodologie sans exposer de détails sur les systèmes vulnérables.",
        ],
    },
    links: {
        github: null,
        documentation: null,
        demo: null,
    },
};
