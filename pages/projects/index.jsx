import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import ProjectCard from '../../components/projects/ProjectCard';
import Seo from '../../components/seo/Seo';
import { projects } from '../../data/projects';

export default function ProjectsIndex({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <>
            <Seo
                title={t('meta.projects.title')}
                description={t('meta.projects.description')}
                path="/projects"
                locale={locale}
            />

            <div className="technical-grid border-b border-line">
                <div className="container-page py-14 lg:py-16">
                    <p className="eyebrow">{t('projects.eyebrow')}</p>
                    <h1 className="mt-4 max-w-[22ch] text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                        {t('projects.title')}
                    </h1>
                    <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
                        {t('projects.description')}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{t('projects.intro')}</p>
                </div>
            </div>

            <section className="section section--flush" aria-label={t('projects.title')}>
                <div className="container-page">
                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project, index) => (
                            <li key={project.slug} className="h-full">
                                <ProjectCard project={project} locale={locale} index={index} />
                            </li>
                        ))}
                    </ul>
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
