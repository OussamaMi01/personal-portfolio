import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import { creativeProjects } from '../../data/creative';
import { site, routePath } from '../../data/site';
import CreativeCard from '../creative/CreativeCard';
import SectionHeading from '../ui/SectionHeading';

export default function CreativePreview({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <section className="section" aria-labelledby="creative-title">
            <div className="container-page">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        id="creative-title"
                        eyebrow={t('home.creative.eyebrow')}
                        title={t('home.creative.title')}
                        description={t('home.creative.description')}
                    />
                    <Link href={routePath('creative', locale)} className="btn btn-secondary">
                        {t('home.creative.cta')}
                    </Link>
                </div>

                <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {creativeProjects.map((item) => (
                        <li key={item.id}>
                            <CreativeCard item={item} locale={locale} />
                        </li>
                    ))}
                </ul>

                <p className="mt-6">
                    <a
                        href={site.links.behance}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-accent text-sm font-medium"
                    >
                        {t('creative.cta')} <span aria-hidden="true">↗</span>
                    </a>
                </p>
            </div>
        </section>
    );
}
