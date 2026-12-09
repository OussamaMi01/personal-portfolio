import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import Seo from '../components/seo/Seo';
import StatusBadge from '../components/ui/StatusBadge';
import { certification, coursework, languages } from '../data/credentials';
import { education } from '../data/experience';
import { tx } from '../lib/i18n';

export default function CredentialsPage({ locale }) {
    const { t } = useTranslation('pages');
    const { t: tc } = useTranslation('common');

    return (
        <>
            <Seo
                title={t('meta.credentials.title')}
                description={t('meta.credentials.description')}
                path="/credentials"
                locale={locale}
            />

            <div className="technical-grid border-b border-line">
                <div className="container-page py-14 lg:py-16">
                    <p className="eyebrow">{t('credentials.eyebrow')}</p>
                    <h1 className="mt-4 max-w-[24ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                        {t('credentials.title')}
                    </h1>
                    <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
                        {t('credentials.description')}
                    </p>
                </div>
            </div>

            <section className="section section--flush" aria-label={t('credentials.title')}>
                <div className="container-page">
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                                {t('credentials.educationHeading')}
                            </h2>
                            <ul className="mt-4 grid gap-4 md:grid-cols-2">
                                {education.map((item) => (
                                    <li key={item.id}>
                                        <article className="card flex h-full flex-col p-5">
                                            <div className="flex items-start justify-between gap-3">
                                                <h3 className="text-[1.05rem] font-semibold leading-snug text-ink">
                                                    {tx(item.degree, locale)}
                                                </h3>
                                                <StatusBadge status={item.statusKey} label={tx(item.status, locale)} />
                                            </div>
                                            <p className="mt-2 text-sm font-medium text-ink">{tx(item.school, locale)}</p>
                                            <p className="mt-1 text-sm text-muted">{tx(item.period, locale)}</p>
                                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                                {tx(item.details, locale)}
                                            </p>
                                        </article>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="grid gap-10 md:grid-cols-2">
                            <div>
                                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                                    {t('credentials.courseworkHeading')}
                                </h2>
                                <ul className="mt-4">
                                    {coursework.map((course) => (
                                        <li
                                            key={course.id}
                                            className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3 last:border-b-0"
                                        >
                                            <div>
                                                <p className="text-sm font-medium text-ink">{course.title}</p>
                                                <p className="text-xs text-muted">{course.provider}</p>
                                            </div>
                                            <StatusBadge status={course.statusKey} label={tx(course.status, locale)} />
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                                    {t('credentials.languagesHeading')}
                                </h2>
                                <ul className="mt-4">
                                    {languages.map((language) => (
                                        <li
                                            key={language.id}
                                            className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0"
                                        >
                                            <p className="text-sm font-medium text-ink">{tx(language.name, locale)}</p>
                                            <span className="tag">{tx(language.level, locale)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                                {t('credentials.certificationHeading')}
                            </h2>
                            <div className="card mt-4 p-5 sm:p-6">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <h3 className="text-[1.05rem] font-semibold text-ink">{certification.name}</h3>
                                    <StatusBadge
                                        status={certification.statusKey}
                                        label={tx(certification.state, locale)}
                                    />
                                </div>
                                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
                                    {tx(certification.description, locale)}
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="mt-10 max-w-3xl rounded-lg border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
                        {t('credentials.note')}
                    </p>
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
