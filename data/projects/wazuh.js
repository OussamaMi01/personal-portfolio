export const wazuh = {
    slug: 'wazuh-siem-lab',
    order: 1,
    featured: true,
    status: 'implemented',
    title: {
        en: 'Wazuh SIEM Lab',
        fr: 'Laboratoire SIEM Wazuh',
    },
    category: {
        en: 'Detection Engineering · SIEM · Threat Monitoring',
        fr: 'Ingénierie de détection · SIEM · Surveillance des menaces',
    },
    badge: {
        en: 'Extensions in progress',
        fr: 'Extensions en cours',
    },
    wordmark: 'WAZUH',
    accent: 'teal',
    summary: {
        en: 'A multi-VM security monitoring environment built to explore endpoint visibility, detection engineering and security event analysis.',
        fr: "Un environnement de supervision de sécurité multi-VM conçu pour explorer la visibilité des points terminaux, l'ingénierie de détection et l'analyse des événements de sécurité.",
    },
    technologies: ['Wazuh', 'Docker', 'Linux', 'MITRE ATT&CK', 'Shuffle SOAR'],
    overview: {
        en: 'The lab runs a Wazuh manager, indexer and dashboard alongside a separately monitored Linux endpoint, each in its own virtual machine. It is used to write and test detection logic against realistic authentication and file-integrity events, and to document what the platform does and does not catch.',
        fr: "Le laboratoire regroupe un manager, un indexer et un tableau de bord Wazuh ainsi qu'un point terminal Linux supervisé, chacun dans sa propre machine virtuelle. Il sert à écrire et tester une logique de détection sur des événements d'authentification et d'intégrité de fichiers réalistes, et à documenter ce que la plateforme détecte — ou non.",
    },
    objectives: {
        en: [
            'Build an isolated multi-VM lab with a Wazuh manager, indexer, dashboard and a monitored endpoint.',
            'Write and validate a custom detection rule for repeated SSH authentication failures.',
            'Enable File Integrity Monitoring on sensitive paths and verify that changes generate alerts.',
            'Map detections to MITRE ATT&CK techniques to document detection coverage.',
            'Practise triage and documentation of the resulting alerts.',
        ],
        fr: [
            "Construire un laboratoire isolé multi-VM avec un manager, un indexer, un tableau de bord Wazuh et un point terminal supervisé.",
            "Écrire et valider une règle de détection personnalisée pour les échecs d'authentification SSH répétés.",
            "Activer la surveillance de l'intégrité des fichiers (FIM) sur des chemins sensibles et vérifier que les modifications génèrent des alertes.",
            'Associer les détections aux techniques MITRE ATT&CK afin de documenter la couverture.',
            "S'entraîner au tri et à la documentation des alertes produites.",
        ],
    },
    architecture: {
        en: 'Virtualised lab: a Linux endpoint forwards events to a dedicated Wazuh manager, which indexes them and exposes the dashboard. The endpoint and the Wazuh stack are separated so that host-level activity and platform components can be observed independently.',
        fr: "Laboratoire virtualisé : un point terminal Linux transmet ses événements à un manager Wazuh dédié, qui les indexe et les expose dans le tableau de bord. Le terminal et la pile Wazuh sont séparés afin d'observer indépendamment l'activité de l'hôte et les composants de la plateforme.",
    },
    implementation: {
        en: [
            'Multi-VM topology with a dedicated Wazuh manager, indexer and dashboard, plus a separately monitored Linux endpoint.',
            'Custom rule 100200 covering repeated SSH authentication failures, complementing the default ruleset.',
            'File Integrity Monitoring enabled on selected system paths, with alerts reviewed after controlled changes.',
            'Detection logic mapped to the MITRE ATT&CK brute-force technique (T1110).',
        ],
        fr: [
            "Topologie multi-VM avec un manager, un indexer et un tableau de bord Wazuh dédiés, ainsi qu'un point terminal Linux supervisé séparément.",
            "Règle personnalisée 100200 couvrant les échecs d'authentification SSH répétés, en complément du jeu de règles par défaut.",
            "Surveillance de l'intégrité des fichiers activée sur certains chemins système, avec revue des alertes après des modifications contrôlées.",
            'Logique de détection associée à la technique MITRE ATT&CK de force brute (T1110).',
        ],
    },
    evidence: [
        {
            title: { en: 'Multi-VM lab architecture', fr: 'Architecture de laboratoire multi-VM' },
            description: {
                en: 'Manager, indexer, dashboard and monitored endpoint run as separate virtual machines.',
                fr: "Le manager, l'indexer, le tableau de bord et le point terminal supervisé s'exécutent dans des machines virtuelles distinctes.",
            },
            status: 'implemented',
            proof: { en: 'Lab topology notes', fr: 'Notes de topologie du laboratoire' },
        },
        {
            title: { en: 'Custom detection rule 100200', fr: 'Règle de détection personnalisée 100200' },
            description: {
                en: 'A custom Wazuh rule extends the default ruleset for repeated SSH authentication failures.',
                fr: "Une règle Wazuh personnalisée étend le jeu de règles par défaut pour les échecs d'authentification SSH répétés.",
            },
            status: 'implemented',
            proof: { en: 'Rule ID 100200', fr: 'Identifiant de règle 100200' },
        },
        {
            title: { en: 'SSH brute-force detection', fr: "Détection de force brute SSH" },
            description: {
                en: 'Simulated failed SSH authentications produced alerts through the custom rule.',
                fr: "Des échecs d'authentification SSH simulés ont produit des alertes via la règle personnalisée.",
            },
            status: 'tested',
            proof: { en: 'Repeated failed logins generated alerts', fr: "Des connexions échouées répétées ont généré des alertes" },
        },
        {
            title: { en: 'File Integrity Monitoring', fr: "Surveillance de l'intégrité des fichiers" },
            description: {
                en: 'Selected system paths are monitored and changes are surfaced as alerts for review.',
                fr: 'Certains chemins système sont surveillés et les modifications remontent sous forme d\'alertes à examiner.',
            },
            status: 'implemented',
            proof: { en: 'Monitored paths configured', fr: 'Chemins surveillés configurés' },
        },
        {
            title: { en: 'MITRE ATT&CK mapping', fr: 'Association MITRE ATT&CK' },
            description: {
                en: 'The detection is documented against the brute-force technique T1110.',
                fr: "La détection est documentée au regard de la technique de force brute T1110.",
            },
            status: 'implemented',
            proof: { en: 'T1110 · Brute Force', fr: 'T1110 · Brute Force' },
        },
    ],
    limitations: {
        en: [
            'Active Response validation is incomplete; automated containment behaviour has not been end-to-end verified.',
            'Shuffle SOAR integration is not operational yet.',
            'Detection tuning has been exercised against simulated authentication failures rather than production traffic.',
        ],
        fr: [
            "La validation d'Active Response est incomplète ; le comportement de confinement automatique n'a pas été vérifié de bout en bout.",
            "L'intégration de Shuffle SOAR n'est pas encore opérationnelle.",
            "Le réglage des détections a été éprouvé sur des échecs d'authentification simulés, et non sur du trafic de production.",
        ],
    },
    nextSteps: {
        en: [
            'Refine Active Response rules and validate containment behaviour in the lab.',
            'Integrate Shuffle SOAR for enrichment and notification.',
            'Document automated response workflows only after end-to-end validation.',
        ],
        fr: [
            "Affiner les règles Active Response et valider le comportement de confinement dans le laboratoire.",
            'Intégrer Shuffle SOAR pour l\'enrichissement et la notification.',
            "Documenter les workflows de réponse automatisée uniquement après une validation de bout en bout.",
        ],
    },
    links: {
        github: null,
        documentation: null,
        demo: null,
    },
};
