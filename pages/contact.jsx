import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';

import ContactSection from '../components/contact/ContactSection';
import Seo from '../components/seo/Seo';

export default function ContactPage({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <>
            <Seo
                title={t('meta.contact.title')}
                description={t('meta.contact.description')}
                path="/contact"
                locale={locale}
            />
            <ContactSection locale={locale} withHeading={false} />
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
