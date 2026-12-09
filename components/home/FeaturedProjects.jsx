import Link from 'next/link';
import { useTranslation } from 'next-i18next';

import { featuredProjects } from '../../data/projects';
import { routePath } from '../../data/site';
import ProjectCard from '../projects/ProjectCard';
import SectionHeading from '../ui/SectionHeading';

export default function FeaturedProjects({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <section className="section section--tinted" aria-labelledby="projects-title">
            <div className="container-page">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        id="projects-title"
                        eyebrow={t('home.projects.eyebrow')}
                        title={t('home.projects.title')}
                        description={t('home.projects.description')}
                    />
                    <Link href={routePath('projects', locale)} className="btn btn-secondary">
                        {t('home.projects.cta')}
                    </Link>
                </div>

                <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {featuredProjects.map((project, index) => (
                        <li key={project.slug} className="h-full">
                            <ProjectCard project={project} locale={locale} index={index} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
