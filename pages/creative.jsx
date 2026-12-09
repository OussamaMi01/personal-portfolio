import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import CreativeCard from '../components/creative/CreativeCard';
import Seo from '../components/seo/Seo';
import { creativeProjects } from '../data/creative';
import { site } from '../data/site';

export default function CreativePage({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <>
            <Seo
                title={t('meta.creative.title')}
                description={t('meta.creative.description')}
                path="/creative"
                locale={locale}
            />

            <div className="technical-grid border-b border-line">
                <div className="container-page py-14 lg:py-16">
                    <p className="eyebrow">{t('creative.eyebrow')}</p>
                    <h1 className="mt-4 max-w-[22ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                        {t('creative.title')}
                    </h1>
                    <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
                        {t('creative.description')}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{t('creative.intro')}</p>
                </div>
            </div>

            <section className="section section--flush" aria-label={t('creative.title')}>
                <div className="container-page">
                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {creativeProjects.map((item) => (
                            <li key={item.id}>
                                <CreativeCard item={item} locale={locale} />
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-xl text-sm leading-relaxed text-muted">{t('creative.note')}</p>
                        <a
                            href={site.links.behance}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-dark"
                        >
                            {t('creative.cta')} <span aria-hidden="true">↗</span>
                        </a>
                    </div>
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
