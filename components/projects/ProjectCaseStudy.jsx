import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import { routePath } from '../../data/site';
import { tx } from '../../lib/i18n';
import BulletList from '../ui/BulletList';
import StatusBadge from '../ui/StatusBadge';
import { TechnologyTags } from '../ui/TechnologyTag';
import ProjectEvidence from './ProjectEvidence';

const SECTIONS = [
    { id: 'overview', labelKey: 'labels.overview' },
    { id: 'objectives', labelKey: 'labels.objectives' },
    { id: 'architecture', labelKey: 'labels.architecture' },
    { id: 'implementation', labelKey: 'labels.implementation' },
    { id: 'evidence', labelKey: 'labels.testing' },
    { id: 'limitations', labelKey: 'labels.limitations' },
    { id: 'next-steps', labelKey: 'labels.nextSteps' },
    { id: 'resources', labelKey: 'labels.resources' },
];

function Section({ index, id, title, children, tone }) {
    return (
        <section id={id} className="scroll-mt-28 border-t border-line pt-8" aria-labelledby={`${id}-heading`}>
            <div className="flex items-baseline gap-3">
                <span className="font-mono text-[0.72rem] text-muted">{index}</span>
                <h2 id={`${id}-heading`} className="text-[1.2rem] font-semibold text-ink">
                    {title}
                </h2>
            </div>
            <div className={`mt-4 ${tone === 'warning' ? 'rounded-lg border border-amber-200 bg-amber-50/60 p-4' : ''}`}>
                {children}
            </div>
        </section>
    );
}

export default function ProjectCaseStudy({ project, locale, related }) {
    const { t } = useTranslation('common');
    const { t: tp } = useTranslation('pages');

    const links = Object.entries(project.links || {}).filter(([, value]) => Boolean(value));

    return (
        <article>
            <div className="technical-grid border-b border-line">
                <div className="container-page py-12 lg:py-14">
                    <Link
                        href={routePath('projects', locale)}
                        className="text-sm font-medium text-muted transition-colors hover:text-ink"
                    >
                        <span aria-hidden="true">←</span> {tp('projects.backLabel')}
                    </Link>

                    <p className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-teal">
                        {tx(project.category, locale)}
                    </p>
                    <h1 className="mt-3 max-w-[24ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.5rem]">
                        {tx(project.title, locale)}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <StatusBadge status={project.status} label={tx(project.badge, locale)} />
                    </div>

                    <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
                        {tx(project.summary, locale)}
                    </p>

                    <TechnologyTags items={project.technologies} className="mt-6" />
                </div>
            </div>

            <div className="container-page py-12">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:gap-16">
                    <nav aria-label={tp('projects.title')} className="hidden lg:block">
                        <div className="sticky top-24">
                            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                                {tp('projects.eyebrow')}
                            </p>
                            <ol className="mt-3 space-y-1.5 border-l border-line">
                                {SECTIONS.map((section, index) => (
                                    <li key={section.id}>
                                        <a
                                            href={`#${section.id}`}
                                            className="flex gap-2 border-l-2 border-transparent py-1 pl-3 text-sm text-muted transition-colors hover:border-accent hover:text-ink"
                                        >
                                            <span className="font-mono text-[0.68rem] text-muted/70">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            {t(section.labelKey)}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </nav>

                    <div className="space-y-10">
                        <Section index="01" id="overview" title={t('labels.overview')}>
                            <p className="max-w-3xl text-[0.975rem] leading-relaxed text-muted">
                                {tx(project.overview, locale)}
                            </p>
                        </Section>

                        <Section index="02" id="objectives" title={t('labels.objectives')}>
                            <BulletList items={project.objectives} locale={locale} />
                        </Section>

                        <Section index="03" id="architecture" title={t('labels.architecture')}>
                            <p className="max-w-3xl text-[0.975rem] leading-relaxed text-muted">
                                {tx(project.architecture, locale)}
                            </p>
                        </Section>

                        <Section index="04" id="implementation" title={t('labels.implementation')}>
                            <BulletList items={project.implementation} locale={locale} />
                        </Section>

                        <Section index="05" id="evidence" title={t('labels.testing')}>
                            <ProjectEvidence items={project.evidence} locale={locale} />
                        </Section>

                        <Section index="06" id="limitations" title={t('labels.limitations')} tone="warning">
                            <BulletList items={project.limitations} locale={locale} />
                        </Section>

                        <Section index="07" id="next-steps" title={t('labels.nextSteps')}>
                            <BulletList items={project.nextSteps} locale={locale} />
                        </Section>

                        <Section index="08" id="resources" title={t('labels.resources')}>
                            {links.length ? (
                                <ul className="space-y-2">
                                    {links.map(([key, value]) => (
                                        <li key={key}>
                                            <a
                                                href={value}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="link-accent text-sm font-medium"
                                            >
                                                {key} <span aria-hidden="true">↗</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="max-w-3xl text-sm leading-relaxed text-muted">
                                    {tp('projects.noResources')}
                                </p>
                            )}
                        </Section>
                    </div>
                </div>

                {related.length ? (
                    <div className="mt-16 border-t border-line pt-8">
                        <h2 className="text-[1.05rem] font-semibold text-ink">{tp('projects.relatedTitle')}</h2>
                        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                            {related.map((item) => (
                                <li key={item.slug}>
                                    <Link
                                        href={`${routePath('projects', locale)}/${item.slug}`}
                                        className="card-surface flex items-center justify-between gap-4 p-4 transition-colors hover:border-accent/40"
                                    >
                                        <span>
                                            <span className="block text-sm font-semibold text-ink">
                                                {tx(item.title, locale)}
                                            </span>
                                            <span className="mt-0.5 block text-xs text-muted">
                                                {tx(item.category, locale)}
                                            </span>
                                        </span>
                                        <span aria-hidden="true" className="text-muted">
                                            →
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}
            </div>
        </article>
    );
}
