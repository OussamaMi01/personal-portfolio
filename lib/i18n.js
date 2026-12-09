// Locale helpers shared by pages and components.

/**
 * Returns a locale-specific string from a `{ en, fr }` value.
 * Plain strings pass through unchanged.
 */
export function tx(value, locale) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string') return value;
    return value[locale] || value.en || '';
}

/**
 * Public path for a canonical route in a given locale.
 * English is unprefixed, French is prefixed with `/fr`.
 */
export function localizedPath(pathname, locale) {
    const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
    const normalized = clean.length > 1 ? clean.replace(/\/+$/, '') : clean;
    if (locale !== 'fr') return normalized;
    return normalized === '/' ? '/fr' : `/fr${normalized}`;
}

/** Absolute canonical URL for a path. */
export function absoluteUrl(pathname, locale, siteUrl) {
    return `${siteUrl}${localizedPath(pathname, locale)}`;
}

/** hreflang alternates for a canonical route. */
export function alternatesFor(pathname, siteUrl) {
    return {
        en: `${siteUrl}${localizedPath(pathname, 'en')}`,
        fr: `${siteUrl}${localizedPath(pathname, 'fr')}`,
        'x-default': `${siteUrl}${localizedPath(pathname, 'en')}`,
    };
}

/** True when `asPath` matches the localized route (ignoring query/hash). */
export function isActivePath(asPath, pathname, locale) {
    const current = (asPath || '').split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
    const target = localizedPath(pathname, locale).replace(/\/+$/, '') || '/';
    if (target === '/' || target === '/fr') return current === target;
    return current === target || current.startsWith(`${target}/`);
}
