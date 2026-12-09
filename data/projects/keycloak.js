export const keycloak = {
    slug: 'keycloak-iam-lab',
    order: 2,
    featured: true,
    status: 'implemented',
    title: {
        en: 'Keycloak IAM Lab',
        fr: 'Laboratoire IAM Keycloak',
    },
    category: {
        en: 'Identity & Access Management · OAuth 2.0 · OIDC',
        fr: "Gestion des identités et des accès · OAuth 2.0 · OIDC",
    },
    badge: {
        en: 'Core implementation',
        fr: 'Implémentation principale',
    },
    wordmark: 'KEYCLOAK',
    accent: 'accent',
    summary: {
        en: 'An IAM integration exploring centralized authentication, access control and JWT validation for a protected application.',
        fr: "Une intégration IAM explorant l'authentification centralisée, le contrôle d'accès et la validation des jetons JWT pour une application protégée.",
    },
    technologies: ['Keycloak', 'OIDC', 'OAuth 2.0', 'JWT', 'RBAC', 'Docker'],
    overview: {
        en: 'A protected application delegates authentication to Keycloak through OpenID Connect. The application validates RS256-signed access tokens against Keycloak\'s published JWKS and enforces role-based access on its endpoints.',
        fr: "Une application protégée délègue l'authentification à Keycloak via OpenID Connect. L'application valide les jetons d'accès signés en RS256 à partir du JWKS publié par Keycloak et applique un contrôle d'accès basé sur les rôles sur ses points de terminaison.",
    },
    objectives: {
        en: [
            'Centralise authentication in Keycloak instead of handling credentials in the application.',
            'Configure a confidential client with a server-side client secret.',
            'Validate token signatures and claims before granting access.',
            'Enforce role-based authorization on protected endpoints.',
            'Verify the observable HTTP outcomes for authorized, forbidden and unauthenticated requests.',
        ],
        fr: [
            "Centraliser l'authentification dans Keycloak plutôt que de gérer les identifiants dans l'application.",
            'Configurer un client confidentiel avec un secret côté serveur.',
            "Valider la signature et les revendications du jeton avant d'accorder l'accès.",
            "Appliquer une autorisation basée sur les rôles sur les points de terminaison protégés.",
            "Vérifier les résultats HTTP observables pour les requêtes autorisées, interdites et non authentifiées.",
        ],
    },
    architecture: {
        en: 'Keycloak issues tokens through an OIDC realm. The application retrieves signing keys from the realm JWKS endpoint, verifies the RS256 signature and the token claims, then applies role checks before returning a protected resource.',
        fr: "Keycloak émet des jetons via un realm OIDC. L'application récupère les clés de signature depuis le point de terminaison JWKS du realm, vérifie la signature RS256 et les revendications du jeton, puis applique les contrôles de rôle avant de renvoyer une ressource protégée.",
    },
    implementation: {
        en: [
            'Keycloak OIDC realm and client configuration for the protected application.',
            'Confidential client using a server-side secret rather than a public browser client.',
            'RS256 access-token signature verification with public keys retrieved from the JWKS endpoint.',
            'Role-Based Access Control enforced on protected routes.',
            'Manual test requests confirming authorized, forbidden and unauthenticated outcomes.',
        ],
        fr: [
            "Configuration d'un realm et d'un client OIDC Keycloak pour l'application protégée.",
            'Client confidentiel utilisant un secret côté serveur plutôt qu\'un client public dans le navigateur.',
            "Vérification de la signature des jetons d'accès RS256 avec les clés publiques récupérées via le point de terminaison JWKS.",
            'Contrôle d\'accès basé sur les rôles appliqué aux routes protégées.',
            "Requêtes de test manuelles confirmant les résultats autorisé, interdit et non authentifié.",
        ],
    },
    evidence: [
        {
            title: { en: 'Keycloak OIDC integration', fr: 'Intégration OIDC Keycloak' },
            description: {
                en: 'The application authenticates users through an OpenID Connect flow backed by Keycloak.',
                fr: "L'application authentifie les utilisateurs via un flux OpenID Connect adossé à Keycloak.",
            },
            status: 'implemented',
            proof: { en: 'OIDC client and realm configuration', fr: 'Configuration du realm et du client OIDC' },
        },
        {
            title: { en: 'Confidential client configuration', fr: 'Configuration de client confidentiel' },
            description: {
                en: 'The client holds its secret server-side; it is not a public browser-only client.',
                fr: "Le client conserve son secret côté serveur ; il ne s'agit pas d'un client public limité au navigateur.",
            },
            status: 'implemented',
            proof: { en: 'Client secret stored server-side', fr: 'Secret du client conservé côté serveur' },
        },
        {
            title: { en: 'RS256 signature verification and JWKS retrieval', fr: 'Vérification de signature RS256 et récupération JWKS' },
            description: {
                en: 'Tokens are verified with RS256 public keys fetched from the realm JWKS endpoint.',
                fr: "Les jetons sont vérifiés à l'aide des clés publiques RS256 récupérées sur le point de terminaison JWKS du realm.",
            },
            status: 'implemented',
            proof: { en: 'JWKS-based validation', fr: 'Validation reposant sur le JWKS' },
        },
        {
            title: { en: 'Role-Based Access Control', fr: "Contrôle d'accès basé sur les rôles" },
            description: {
                en: 'Roles carried in the token determine whether a protected endpoint responds.',
                fr: "Les rôles portés par le jeton déterminent si un point de terminaison protégé répond.",
            },
            status: 'implemented',
            proof: { en: 'Role checks on protected routes', fr: 'Contrôles de rôle sur les routes protégées' },
        },
        {
            title: { en: 'Tested HTTP outcomes: 200, 403, 401', fr: 'Résultats HTTP testés : 200, 403, 401' },
            description: {
                en: 'Manual requests produced 200 for an authorized request, 403 without the required role, and 401 with a missing or invalid token.',
                fr: "Des requêtes manuelles ont produit 200 pour une requête autorisée, 403 sans le rôle requis, et 401 avec un jeton absent ou invalide.",
            },
            status: 'tested',
            proof: { en: '200 · 403 · 401', fr: '200 · 403 · 401' },
        },
    ],
    limitations: {
        en: [
            'PKCE is not implemented yet; the current client relies on a server-side secret.',
            'Token refresh and session renewal are not implemented.',
            'The deployment has not been moved to Kubernetes.',
        ],
        fr: [
            "PKCE n'est pas encore implémenté ; le client actuel repose sur un secret côté serveur.",
            'Le rafraîchissement des jetons et le renouvellement de session ne sont pas implémentés.',
            "Le déploiement n'a pas encore été porté sur Kubernetes.",
        ],
    },
    nextSteps: {
        en: [
            'Add PKCE for public-client and browser-based flows.',
            'Implement token refresh and session renewal.',
            'Deploy the stack on Kubernetes and review its security configuration.',
        ],
        fr: [
            'Ajouter PKCE pour les flux publics et les flux dans le navigateur.',
            'Implémenter le rafraîchissement des jetons et le renouvellement de session.',
            'Déployer la pile sur Kubernetes et revoir sa configuration de sécurité.',
        ],
    },
    links: {
        github: null,
        documentation: null,
        demo: null,
    },
};
