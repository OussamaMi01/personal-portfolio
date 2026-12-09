import fs from 'fs';
import path from 'path';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';

import ContactSection from '../components/contact/ContactSection';
import CreativePreview from '../components/home/CreativePreview';
import CredentialsPreview from '../components/credentials/CredentialsPreview';
import EngineeringEvidence from '../components/home/EngineeringEvidence';
import ExperiencePreview from '../components/home/ExperiencePreview';
import FeaturedProjects from '../components/home/FeaturedProjects';
import HeroSection from '../components/home/HeroSection';
import MicrosoftSecurityFocus from '../components/home/MicrosoftSecurityFocus';
import Seo from '../components/seo/Seo';
import TechnicalCapabilities from '../components/home/TechnicalCapabilities';
import { certification } from '../data/credentials';
import { education } from '../data/experience';
import { site } from '../data/site';

export default function Home({ locale, hasCv }) {
    const { t } = useTranslation('pages');
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        url: site.url,
        email: site.email,
        jobTitle: 'Cybersecurity Master’s Student',
        description:
            'Cybersecurity master’s student focused on application security, identity and access management, and detection engineering.',
        address: { '@type': 'PostalAddress', addressLocality: 'Sfax', addressCountry: 'TN' },
        alumniOf: [
            { '@type': 'CollegeOrUniversity', name: 'FSEG Sfax' },
            { '@type': 'CollegeOrUniversity', name: 'ISSAT Kasserine' },
        ],
        knowsAbout: ['Application Security', 'Identity and Access Management', 'Detection Engineering', 'Full-Stack Development'],
        sameAs: [site.links.github, site.links.linkedin, site.links.behance],
    };

    return (
        <>
            <Seo
                title="Application Security, IAM & Detection Engineering"
                description="Cybersecurity Master's student at FSEG Sfax, exploring Application Security, IAM and Detection Engineering through hands-on labs and software engineering."
                path="/"
                locale={locale}
                jsonLd={jsonLd}
            />
            <HeroSection hasCv={hasCv} locale={locale} />
            <EngineeringEvidence />
            <FeaturedProjects locale={locale} />
            <TechnicalCapabilities locale={locale} />
            <ExperiencePreview locale={locale} />

            <section className="section" aria-labelledby="credentials-preview-title">
                <div className="container-page">
                    <p className="eyebrow">{t('home.credentials.eyebrow')}</p>
                    <h2
                        id="credentials-preview-title"
                        className="mt-4 max-w-2xl text-[1.75rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.1rem]"
                    >
                        {t('home.credentials.title')}
                    </h2>
                    <CredentialsPreview locale={locale} education={education} certification={certification} />
                </div>
            </section>

            <MicrosoftSecurityFocus locale={locale} />
            <CreativePreview locale={locale} />
            <ContactSection locale={locale} />
        </>
    );
}

export async function getStaticProps({ locale }) {
    const cvPath = path.join(process.cwd(), 'public', site.cv.path);
    const hasCv = site.cv.verified === true && fs.existsSync(cvPath);

    return {
        props: {
            locale,
            hasCv,
            ...(await serverSideTranslations(locale, ['common', 'pages'])),
        },
    };
}
