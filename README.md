# Oussama Missaoui — Cybersecurity & Full-Stack Portfolio

Bilingual (EN/FR) personal portfolio showcasing cybersecurity engineering, DevSecOps labs, and full-stack web development projects.

## Positioning

Focused on application security, Identity & Access Management (IAM), SOC monitoring, and secure full-stack engineering. Built with a centralized configuration (`data/site.js`) and clean, responsive UI.

## Featured Labs & Projects

- **Keycloak IAM Lab** (`keycloak-iam-lab`) — Identity & Access Management lab with Keycloak, OIDC/OAuth2 flows, and automated CI checks.
- **Wazuh SOC Lab** (`wazuh-soc-lab`) — Security Operations Center monitoring and alerting lab with automated validation workflows.
- **Easy Auth App** (`easy-auth-app`) — Authentication-focused web application built with Next.js and TypeScript.

## Tech Stack

- **Framework:** Next.js 15 & React 18
- **Styling:** Tailwind CSS
- **Internationalization:** `next-i18next` (EN/FR)
- **Contact / Mail:** Nodemailer
- **Code Quality:** ESLint

## EN/FR Localization

- English is served on unprefixed routes (e.g. `/`, `/projects`, `/skills`, `/credentials`, `/contact`).
- French is served under `/fr` (e.g. `/fr/projects`, `/fr/skills`, `/fr/contact`) with mirrored path segments so language switching preserves the current page.

## Local Setup

```bash
# Clone the repository
git clone <repository-url>
cd personal-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
npm run start

# Run linter
npm run lint
```
