import { useTranslation } from 'next-i18next';

import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

/**
 * Shared page shell: skip link, header, main landmark and footer.
 */
export default function Layout({ children }) {
    const { t } = useTranslation('common');

    return (
        <>
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
                {t('a11y.skipToContent')}
            </a>
            <SiteHeader />
            <main id="main-content" tabIndex={-1} className="min-h-[60vh]">
                {children}
            </main>
            <SiteFooter />
        </>
    );
}
