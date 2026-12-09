import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import { featuredProjects } from '../../data/projects';
import { site, routePath } from '../../data/site';
import { tx } from '../../lib/i18n';
import StatusBadge from '../ui/StatusBadge';
import Reveal from '../ui/Reveal';

export default function HeroSection({ hasCv = false, locale = 'en' }) {
    const { t } = useTranslation('pages');
    const { t: tc } = useTranslation('common');

    const focus = t('home.hero.focus', { returnObjects: true });

    return (
        <section className="hero-surface border-b border-line" aria-labelledby="hero-title">
            <div className="container-page">
                <div className="grid items-start gap-12 py-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16 lg:py-16">
                    <Reveal>
                        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/80 px-3 py-1 text-xs font-medium text-ink">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal" />
                            {t('home.hero.availability')}
                        </p>

                        <h1
                            id="hero-title"
                            className="mt-6 max-w-[18ch] text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.9rem] lg:text-[3.3rem]"
                        >
                            {t('home.hero.title')}
                        </h1>

                        <div className="mt-6 max-w-[54ch] space-y-3 text-[1.0625rem] leading-relaxed text-muted">
                            <p>{t('home.hero.intro1')}</p>
                            <p>{t('home.hero.intro2')}</p>
                        </div>

                        <ul className="mt-6 flex flex-wrap gap-2" aria-label={tc('labels.focusAreas')}>
                            {Array.isArray(focus)
                                ? focus.map((item) => (
                                      <li key={item} className="tag border-accent/25 bg-accent-soft text-accent-strong">
                                          {item}
                                      </li>
                                  ))
                                : null}
                        </ul>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a href="#engineering-evidence" className="btn btn-primary">
                                {t('home.hero.primaryCta')}
                            </a>
                            {hasCv ? (
                                <a href={site.cv.path} download className="btn btn-secondary">
                                    {t('home.hero.secondaryCta')}
                                    <span className="font-mono text-[0.7rem] text-muted">{site.cv.language}</span>
                                </a>
                            ) : null}
                            <Link href={routePath('contact', locale)} className="btn btn-secondary">
                                {t('home.hero.tertiaryCta')}
                            </Link>
                        </div>

                        <dl className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-xs text-muted">
                            <div className="flex items-center gap-2">
                                <dt className="sr-only">{tc('labels.availability')}</dt>
                                <dd className="flex items-center gap-2">
                                    <span aria-hidden="true">◎</span>
                                    {t('home.hero.location')}
                                </dd>
                            </div>
                            <div>
                                <dt className="sr-only">{tc('labels.education')}</dt>
                                <dd>{t('home.hero.metaDegree')}</dd>
                            </div>
                            <div>
                                <dt className="sr-only">{t('home.hero.metaGraduation')}</dt>
                                <dd>{t('home.hero.metaGraduation')}</dd>
                            </div>
                        </dl>
                    </Reveal>

                    <Reveal delay={120} className="lg:justify-self-end">
                        <div className="w-full max-w-[440px] overflow-hidden rounded-card border border-line bg-bg shadow-[0_1px_2px_rgba(17,24,39,0.04),0_18px_44px_-30px_rgba(17,24,39,0.4)]">
                            <div className="relative aspect-[5/4] w-full bg-surface">
                                <Image
                                    src="/images/about/Oussama_profile_pic.jpg"
                                    alt={t('home.hero.portraitAlt')}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 92vw, 440px"
                                    className="object-cover object-top"
                                />
                            </div>

                            <div className="border-t border-line p-4">
                                <p className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                                    {t('home.hero.panelTitle')}
                                    <span aria-hidden="true" className="text-teal">
                                        ●
                                    </span>
                                </p>
                                <ul className="mt-1 divide-y divide-line">
                                    {featuredProjects.map((project) => (
                                        <li key={project.slug}>
                                            <Link
                                                href={`${routePath('projects', locale)}/${project.slug}`}
                                                className="group flex items-center justify-between gap-3 py-2.5"
                                            >
                                                <span className="min-w-0">
                                                    <span className="block truncate text-[0.83rem] font-semibold text-ink group-hover:text-accent-strong">
                                                        {tx(project.title, locale)}
                                                    </span>
                                                    <span className="mt-0.5 block truncate text-[0.68rem] text-muted">
                                                        {tx(project.category, locale)}
                                                    </span>
                                                </span>
                                                <span className="flex flex-none items-center gap-2">
                                                    <StatusBadge status={project.status} />
                                                    <span aria-hidden="true" className="text-muted">
                                                        →
                                                    </span>
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
