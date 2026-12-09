import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import ProjectCaseStudy from '../../components/projects/ProjectCaseStudy';
import Seo from '../../components/seo/Seo';
import { getProject, getProjectSlugs, projects } from '../../data/projects';
import { tx } from '../../lib/i18n';

export default function ProjectPage({ project, related, locale }) {
    return (
        <>
            <Seo
                title={tx(project.title, locale)}
                description={tx(project.summary, locale)}
                path={`/projects/${project.slug}`}
                locale={locale}
                type="article"
            />
            <ProjectCaseStudy project={project} locale={locale} related={related} />
        </>
    );
}

export async function getStaticPaths({ locales }) {
    const paths = [];
    for (const locale of locales) {
        for (const slug of getProjectSlugs()) {
            paths.push({ params: { slug }, locale });
        }
    }
    return { paths, fallback: false };
}

export async function getStaticProps({ params, locale }) {
    const project = getProject(params.slug);

    if (!project) {
        return { notFound: true };
    }

    const related = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

    return {
        props: {
            project,
            related,
            locale,
            ...(await serverSideTranslations(locale, ['common', 'pages'])),
        },
    };
}
