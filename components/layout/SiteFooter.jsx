import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

import { site, primaryNavKeys, routePath } from '../../data/site';

const ExternalLink = ({ href, children, label }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="inline-flex min-h-[36px] items-center text-sm text-muted transition-colors hover:text-ink"
    >
        {children}
        <span aria-hidden="true" className="ml-1 text-xs">
            ↗
        </span>
    </a>
);

export default function SiteFooter() {
    const router = useRouter();
    const { t } = useTranslation('common');
    const locale = router.locale || 'en';
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-line bg-surface">
            <div className="container-page py-14">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
                    <div>
                        <p className="font-mono text-lg font-semibold text-ink">
                            OM<span className="text-accent">.</span>
                        </p>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                            {t('footer.tagline')}
                        </p>
                        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-ink">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal" />
                            {site.availability[locale] || site.availability.en}
                        </p>
                    </div>

                    <nav aria-label={t('footer.navigation')}>
                        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                            {t('footer.navigation')}
                        </h2>
                        <ul className="mt-4 space-y-2">
                            {[...primaryNavKeys, 'creative'].map((key) => (
                                <li key={key}>
                                    <Link
                                        href={routePath(key, locale)}
                                        className="text-sm text-muted transition-colors hover:text-ink"
                                    >
                                        {t(`nav.${key}`)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                            {t('footer.connect')}
                        </h2>
                        <ul className="mt-4 space-y-1.5">
                            <li>
                                <ExternalLink href={site.links.github} label="GitHub">
                                    GitHub
                                </ExternalLink>
                            </li>
                            <li>
                                <ExternalLink href={site.links.linkedin} label="LinkedIn">
                                    LinkedIn
                                </ExternalLink>
                            </li>
                            <li>
                                <ExternalLink href={site.links.behance} label="Behance">
                                    Behance
                                </ExternalLink>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${site.email}`}
                                    className="inline-flex min-h-[36px] items-center text-sm text-muted transition-colors hover:text-ink"
                                >
                                    {site.email}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={site.cv.path}
                                    download
                                    className="inline-flex min-h-[36px] items-center text-sm text-muted transition-colors hover:text-ink"
                                >
                                    {t('actions.downloadCv')} ({site.cv.language})
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
                    <p>© {year} {site.name}. {t('footer.rights')}</p>
                    <p>{t('footer.builtWith')}</p>
                </div>
            </div>
        </footer>
    );
}
