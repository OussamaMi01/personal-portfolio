import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import Seo from '../components/seo/Seo';

export default function ExperiencePage({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <>
            <Seo
                title={t('meta.experience.title')}
                description={t('meta.experience.description')}
                path="/experience"
                locale={locale}
            />

            <div className="technical-grid border-b border-line">
                <div className="container-page py-14 lg:py-16">
                    <p className="eyebrow">{t('experience.eyebrow')}</p>
                    <h1 className="mt-4 max-w-[24ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                        {t('experience.title')}
                    </h1>
                    <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
                        {t('experience.description')}
                    </p>
                </div>
            </div>

            <section className="section section--flush" aria-label={t('experience.title')}>
                <div className="container-page max-w-4xl">
                    <p className="text-sm leading-relaxed text-muted">{t('experience.intro')}</p>
                    <ExperienceTimeline locale={locale} />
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
