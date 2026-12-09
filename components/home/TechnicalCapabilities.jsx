import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import { skillGroups } from '../../data/skills';
import { routePath } from '../../data/site';
import { tx } from '../../lib/i18n';
import SectionHeading from '../ui/SectionHeading';

export default function TechnicalCapabilities({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <section className="section" aria-labelledby="capabilities-title">
            <div className="container-page">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        id="capabilities-title"
                        eyebrow={t('home.capabilities.eyebrow')}
                        title={t('home.capabilities.title')}
                        description={t('home.capabilities.description')}
                    />
                    <Link href={routePath('skills', locale)} className="btn btn-secondary">
                        {t('home.capabilities.cta')}
                    </Link>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {skillGroups.map((group) => (
                        <article key={group.key} className="card-surface flex flex-col p-5">
                            <p className="font-mono text-[0.7rem] tracking-wide text-muted">{group.index}</p>
                            <h3 className="mt-2 text-[1.05rem] font-semibold text-ink">{tx(group.title, locale)}</h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted">{tx(group.subtitle, locale)}</p>
                            <ul className="mt-4 flex flex-wrap gap-1.5">
                                {group.items.slice(0, 6).map((item) => (
                                    <li key={item} className="tag">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
