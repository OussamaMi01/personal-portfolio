import { wazuh } from './wazuh';
import { keycloak } from './keycloak';
import { owasp } from './owasp';

export const projects = [wazuh, keycloak, owasp].sort((a, b) => a.order - b.order);

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug) {
    return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs() {
    return projects.map((project) => project.slug);
}
