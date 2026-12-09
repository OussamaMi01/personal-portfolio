'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

import { site, primaryNavKeys, routePath } from '../../data/site';
import { isActivePath, localizedPath } from '../../lib/i18n';

function NavLink({ item, locale, asPath, onNavigate }) {
    const href = routePath(item, locale);
    const active = isActivePath(asPath, routePath(item, 'en'), locale);

    return (
        <Link
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`relative rounded-md px-1 py-2 text-[0.9375rem] font-medium transition-colors ${
                active ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
        >
            {item.label}
            <span
                aria-hidden="true"
                className={`absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-accent transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                }`}
            />
        </Link>
    );
}

export default function SiteHeader() {
    const router = useRouter();
    const { t } = useTranslation('common');
    const [open, setOpen] = useState(false);

    const locale = router.locale || 'en';
    const asPath = router.asPath || '/';

    // Close the mobile menu whenever the route changes.
    useEffect(() => {
        setOpen(false);
    }, [asPath]);

    // Escape closes the mobile menu.
    useEffect(() => {
        if (!open) return undefined;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open]);

    // Current path without the French prefix, so language links stay on-page.
    const withoutLocale = (() => {
        const clean = asPath.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
        if (clean === '/fr') return '/';
        return clean.startsWith('/fr/') ? clean.slice(3) : clean;
    })();

    const navItems = primaryNavKeys.map((key) => ({
        key,
        label: t(`nav.${key}`),
        path: routePath(key, 'en'),
    }));

    return (
        <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/90 backdrop-blur-md">
            <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-4">
                <Link
                    href={routePath('overview', locale)}
                    className="flex items-baseline gap-2 rounded-md py-2"
                    aria-label={t('a11y.homeLink', 'Oussama Missaoui — home')}
                >
                    <span className="font-mono text-[1.05rem] font-semibold tracking-tight text-ink">
                        OM<span className="text-accent">.</span>
                    </span>
                    <span className="hidden text-[0.8rem] font-medium text-muted sm:inline">
                        {t('nav.overview')}
                    </span>
                </Link>

                <nav aria-label={t('a11y.mainNav', 'Main navigation')} className="hidden items-center gap-7 lg:flex">
                    {navItems.map((item) => (
                        <NavLink key={item.key} item={item} locale={locale} asPath={asPath} />
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <div
                        className="hidden items-center gap-0.5 rounded-full border border-line bg-surface p-0.5 sm:flex"
                        role="group"
                        aria-label={t('a11y.languageSelector', 'Language')}
                    >
                        <Link
                            href={withoutLocale}
                            locale="en"
                            aria-current={locale === 'en' ? 'true' : undefined}
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                locale === 'en' ? 'bg-bg text-ink shadow-sm' : 'text-muted hover:text-ink'
                            }`}
                        >
                            EN
                        </Link>
                        <Link
                            href={withoutLocale}
                            locale="fr"
                            aria-current={locale === 'fr' ? 'true' : undefined}
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                locale === 'fr' ? 'bg-bg text-ink shadow-sm' : 'text-muted hover:text-ink'
                            }`}
                        >
                            FR
                        </Link>
                    </div>

                    <Link href={routePath('contact', locale)} className="btn btn-primary hidden md:inline-flex">
                        {t('nav.contact')}
                    </Link>

                    <button
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        aria-expanded={open}
                        aria-controls="mobile-navigation"
                        aria-label={open ? t('a11y.closeMenu', 'Close menu') : t('a11y.openMenu', 'Open menu')}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink lg:hidden"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                            {open ? (
                                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                            ) : (
                                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {open ? (
                <div id="mobile-navigation" className="border-t border-line bg-bg lg:hidden">
                    <nav aria-label={t('a11y.mainNav', 'Main navigation')} className="container-page py-4">
                        <ul className="flex flex-col">
                            {navItems.map((item) => (
                                <li key={item.key}>
                                    <Link
                                        href={routePath(item.key, locale)}
                                        onClick={() => setOpen(false)}
                                        aria-current={
                                            isActivePath(asPath, item.path, locale) ? 'page' : undefined
                                        }
                                        className="flex min-h-[44px] items-center border-b border-line/60 text-[0.95rem] font-medium text-ink"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href={routePath('creative', locale)}
                                    onClick={() => setOpen(false)}
                                    className="flex min-h-[44px] items-center text-[0.95rem] font-medium text-muted"
                                >
                                    {t('nav.creative')}
                                </Link>
                            </li>
                        </ul>

                        <div className="mt-4 flex items-center gap-2" role="group" aria-label={t('a11y.languageSelector', 'Language')}>
                            <Link
                                href={withoutLocale}
                                locale="en"
                                className={`btn ${locale === 'en' ? 'btn-dark' : 'btn-secondary'} flex-1`}
                            >
                                English
                            </Link>
                            <Link
                                href={withoutLocale}
                                locale="fr"
                                className={`btn ${locale === 'fr' ? 'btn-dark' : 'btn-secondary'} flex-1`}
                            >
                                Français
                            </Link>
                        </div>
                    </nav>
                </div>
            ) : null}
        </header>
    );
}
