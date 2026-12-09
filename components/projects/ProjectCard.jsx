import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import { routePath } from '../../data/site';
import { tx } from '../../lib/i18n';
import StatusBadge from '../ui/StatusBadge';
import { TechnologyTags } from '../ui/TechnologyTag';

const ACCENTS = {
    teal: 'bg-teal',
    accent: 'bg-accent',
    amber: 'bg-amber-400',
};

/**
 * Project card used on the homepage and on the projects index.
 * The title carries the link; the whole card is not clickable so that nested
 * interactive elements stay valid and keyboard order stays predictable.
 */
export default function ProjectCard({ project, locale, index }) {
    const { t } = useTranslation('common');
    const href = `${routePath('projects', locale)}/${project.slug}`;

    return (
        <article className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_1px_2px_rgba(17,24,39,0.04),0_18px_40px_-32px_rgba(17,24,39,0.45)]">
            <div className="relative border-b border-line bg-surface px-5 pb-5 pt-4">
                <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] ${ACCENTS[project.accent] || 'bg-accent'}`}
                />
                <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                        {String(index + 1).padStart(2, '0')} · {tx(project.category, locale).split('·')[0].trim()}
                    </span>
                    <StatusBadge status={project.status} />
                </div>
                <p className="mt-5 font-mono text-[1.15rem] font-semibold tracking-tight text-ink">
                    {project.wordmark}
                </p>
                <p className="mt-1 text-[0.72rem] uppercase tracking-[0.1em] text-teal">
                    {tx(project.badge, locale)}
                </p>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[1.15rem] font-semibold leading-snug text-ink">
                    <Link href={href} className="hover:text-accent-strong">
                        {tx(project.title, locale)}
                    </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tx(project.summary, locale)}</p>

                <TechnologyTags items={project.technologies.slice(0, 4)} className="mt-4" />

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <Link href={href} className="link-accent text-sm font-medium">
                        {t('actions.openCaseStudy')}
                    </Link>
                    <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-0.5">
                        →
                    </span>
                </div>
            </div>
        </article>
    );
}
