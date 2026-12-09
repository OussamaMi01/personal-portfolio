import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import BulletList from '../components/ui/BulletList';
import Seo from '../components/seo/Seo';
import SectionHeading from '../components/ui/SectionHeading';
import { microsoftFocus, skillGroups } from '../data/skills';
import { tx } from '../lib/i18n';

export default function SkillsPage({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <>
            <Seo
                title={t('meta.skills.title')}
                description={t('meta.skills.description')}
                path="/skills"
                locale={locale}
            />

            <div className="technical-grid border-b border-line">
                <div className="container-page py-14 lg:py-16">
                    <p className="eyebrow">{t('skills.eyebrow')}</p>
                    <h1 className="mt-4 max-w-[24ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                        {t('skills.title')}
                    </h1>
                    <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
                        {t('skills.description')}
                    </p>
                </div>
            </div>

            <section className="section section--flush" aria-label={t('skills.title')}>
                <div className="container-page">
                    <p className="max-w-3xl text-sm leading-relaxed text-muted">{t('skills.intro')}</p>

                    <div className="mt-8 rounded-card border border-line bg-surface p-5">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                            {t('skills.focusTitle')}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {t('skills.focusChips', { returnObjects: true }).map((chip) => (
                                <li key={chip} className="tag border-accent/25 bg-accent-soft text-accent-strong">
                                    {chip}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-6 space-y-5">
                        {skillGroups.map((group) => (
                            <article key={group.key} className="card p-6 sm:p-7">
                                <div className="flex flex-wrap items-baseline gap-3">
                                    <span className="font-mono text-[0.72rem] text-muted">{group.index}</span>
                                    <h2 className="text-[1.15rem] font-semibold text-ink">{tx(group.title, locale)}</h2>
                                </div>
                                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                                    {tx(group.subtitle, locale)}
                                </p>
                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <li key={item} className="tag">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>

                    <div className="mt-10 rounded-card bg-dark p-6 text-white sm:p-8">
                        <h2 className="text-[1.2rem] font-semibold">{tx(microsoftFocus.title, locale)}</h2>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
                            {tx(microsoftFocus.description, locale)}
                        </p>
                        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {microsoftFocus.topics.map((topic) => (
                                <li key={topic.name} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                                    <p className="text-sm font-medium text-white">{topic.name}</p>
                                    <p className="mt-1 text-[0.68rem] uppercase tracking-[0.12em] text-teal">
                                        {tx(topic.status, locale)}
                                    </p>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 max-w-2xl border-l-2 border-teal/70 pl-4 text-xs leading-relaxed text-white/60">
                            {tx(microsoftFocus.note, locale)}
                        </p>
                    </div>

                    <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">{t('skills.note')}</p>
                </div>
            </section>
        </>
    );
}

export async function getStaticProps({ locale }) {
    return {
        props: {
            locale,
            ...(await serverSideTranslations(locale, ['common', 'pages'])),
        },
    };
}
