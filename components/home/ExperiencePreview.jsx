import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import { routePath } from '../../data/site';
import ExperienceTimeline from '../experience/ExperienceTimeline';
import SectionHeading from '../ui/SectionHeading';

export default function ExperiencePreview({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <section className="section" aria-labelledby="experience-title">
            <div className="container-page">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        id="experience-title"
                        eyebrow={t('home.experience.eyebrow')}
                        title={t('home.experience.title')}
                    />
                    <Link href={routePath('experience', locale)} className="btn btn-secondary">
                        {t('home.experience.cta')}
                    </Link>
                </div>

                <ExperienceTimeline locale={locale} />
            </div>
        </section>
    );
}
