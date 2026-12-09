import { Html, Head, Main, NextScript } from 'next/document';

/**
 * The document `lang` attribute follows the active locale so screen readers and
 * search engines get the correct language for every page.
 */
export default function Document({ locale = 'en' }) {
    return (
        <Html lang={locale}>
            <Head>
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="preload" href="/fonts/GeneralSans-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}

Document.getInitialProps = async (ctx) => {
    const initialProps = await ctx.defaultGetInitialProps(ctx);
    return { ...initialProps, locale: ctx.locale || 'en' };
};
