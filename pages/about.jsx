import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import Seo from '../components/seo/Seo';
import { site } from '../data/site';
import { languages } from '../data/credentials';
import { tx } from '../lib/i18n';

export default function AboutPage({ locale }) {
    const { t } = useTranslation('pages');
    const paragraphs = t('about.paragraphs', { returnObjects: true });
    const focusItems = t('about.focusItems', { returnObjects: true });

    return (
        <>
            <Seo
                title={t('meta.about.title')}
                description={t('meta.about.description')}
                path="/about"
                locale={locale}
            />

            <div className="technical-grid border-b border-line">
                <div className="container-page py-14 lg:py-16">
                    <p className="eyebrow">{t('about.eyebrow')}</p>
                    <h1 className="mt-4 max-w-[24ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                        {t('about.title')}
                    </h1>
                    <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
                        {t('about.description')}
                    </p>
                </div>
            </div>

            <section className="section section--flush" aria-label={t('about.title')}>
                <div className="container-page">
                    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                        <div>
                            <div className="overflow-hidden rounded-card border border-line bg-surface">
                                <div className="relative aspect-[4/5] w-full">
                                    <Image
                                        src="/images/about/Oussama_profile_pic.jpg"
                                        alt={t('home.hero.portraitAlt')}
                                        fill
                                        sizes="(max-width: 1024px) 90vw, 380px"
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            <dl className="mt-6 space-y-3 text-sm">
                                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
                                    <dt className="text-muted">{t('contact.locationLabel')}</dt>
                                    <dd className="text-ink">{site.location[locale] || site.location.en}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
                                    <dt className="text-muted">{t('contact.availabilityLabel')}</dt>
                                    <dd className="text-right text-ink">{site.availability[locale] || site.availability.en}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted">Email</dt>
                                    <dd>
                                        <a href={`mailto:${site.email}`} className="link-accent">
                                            {site.email}
                                        </a>
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div>
                            <div className="space-y-4 text-[1.0125rem] leading-relaxed text-muted">
                                {Array.isArray(paragraphs)
                                    ? paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)
                                    : null}
                            </div>

                            <h2 className="mt-10 text-[1.15rem] font-semibold text-ink">{t('about.focusTitle')}</h2>
                            <ul className="mt-4 space-y-3">
                                {Array.isArray(focusItems)
                                    ? focusItems.map((item) => (
                                          <li key={item.title} className="card-surface p-4">
                                              <h3 className="text-[0.975rem] font-semibold text-ink">{item.title}</h3>
                                              <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
                                          </li>
                                      ))
                                    : null}
                            </ul>

                            <h2 className="mt-10 text-[1.15rem] font-semibold text-ink">{t('about.approachTitle')}</h2>
                            <p className="mt-2 max-w-2xl text-[0.975rem] leading-relaxed text-muted">
                                {t('about.approachBody')}
                            </p>

                            <h2 className="mt-10 text-[1.15rem] font-semibold text-ink">{t('credentials.languagesHeading')}</h2>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {languages.map((language) => (
                                    <li key={language.id} className="tag">
                                        {tx(language.name, locale)} · {tx(language.level, locale)}
                                    </li>
                                ))}
                            </ul>
                        </div>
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
