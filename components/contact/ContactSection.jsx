import { useTranslation } from 'next-i18next';

import { site } from '../../data/site';
import ContactForm from './ContactForm';

export default function ContactSection({ locale, withHeading = true }) {
    const { t } = useTranslation('pages');

    return (
        <section id="contact" className="section" aria-labelledby={withHeading ? 'contact-title' : undefined}>
            <div className="container-page">
                <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                    <div>
                        {withHeading ? (
                            <>
                                <p className="eyebrow">{t('home.contact.eyebrow')}</p>
                                <h2
                                    id="contact-title"
                                    className="mt-4 max-w-[22ch] text-[1.75rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.1rem]"
                                >
                                    {t('home.contact.title')}
                                </h2>
                                <p className="mt-4 max-w-lg text-[1.0125rem] leading-relaxed text-muted">
                                    {t('home.contact.description')}
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="eyebrow">{t('contact.eyebrow')}</p>
                                <h1 className="mt-4 max-w-[22ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                                    {t('contact.title')}
                                </h1>
                                <p className="mt-4 max-w-lg text-[1.0125rem] leading-relaxed text-muted">
                                    {t('contact.description')}
                                </p>
                            </>
                        )}

                        <dl className="mt-8 space-y-4 border-t border-line pt-6">
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                                    Email
                                </dt>
                                <dd className="mt-1">
                                    <a href={`mailto:${site.email}`} className="link-accent text-sm font-medium">
                                        {site.email}
                                    </a>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                                    {t('contact.locationLabel')}
                                </dt>
                                <dd className="mt-1 text-sm text-ink">{site.location[locale] || site.location.en}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                                    {t('contact.availabilityLabel')}
                                </dt>
                                <dd className="mt-1 text-sm text-ink">
                                    {site.availability[locale] || site.availability.en}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <ContactForm />
                </div>
            </div>
        </section>
    );
}
