import Head from 'next/head';

import { site } from '../../data/site';
import { alternatesFor, localizedPath } from '../../lib/i18n';

const DEFAULT_TITLE = 'Oussama Missaoui | Application Security, IAM & Detection Engineering';
const DEFAULT_DESCRIPTION =
    "Cybersecurity Master's student at FSEG Sfax, exploring Application Security, IAM and Detection Engineering through hands-on labs and software engineering.";

/**
 * Per-route metadata: unique title/description, canonical URL, EN/FR
 * hreflang alternates and Open Graph tags.
 */
export default function Seo({
    title,
    description = DEFAULT_DESCRIPTION,
    path = '/',
    locale = 'en',
    image = '/images/og-cover.png',
    type = 'website',
    jsonLd = null,
    noIndex = false,
}) {
    const canonical = `${site.url}${localizedPath(path, locale)}`;
    const alternates = alternatesFor(path, site.url);
    const fullTitle = title ? `${title} | ${site.name}` : DEFAULT_TITLE;
    const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`;

    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={canonical} />
            <link rel="alternate" hrefLang="en" href={alternates.en} />
            <link rel="alternate" hrefLang="fr" href={alternates.fr} />
            <link rel="alternate" hrefLang="x-default" href={alternates['x-default']} />

            <meta name="author" content={site.name} />
            <meta name="robots" content={noIndex ? 'noindex, follow' : 'index, follow'} />
            <meta name="theme-color" content="#6d5ae6" />

            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={site.name} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:alt" content={`${site.name} — portfolio`} />
            <meta property="og:locale" content={locale === 'fr' ? 'fr_FR' : 'en_US'} />
            <meta property="og:locale:alternate" content={locale === 'fr' ? 'en_US' : 'fr_FR'} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />

            {jsonLd ? (
                <script
                    type="application/ld+json"
                    // Content is built locally from static data, never from user input.
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            ) : null}
        </Head>
    );
}
