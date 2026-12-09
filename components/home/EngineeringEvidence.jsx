import { useTranslation } from 'next-i18next';

import SectionHeading from '../ui/SectionHeading';
import StatusBadge from '../ui/StatusBadge';

export default function EngineeringEvidence() {
    const { t } = useTranslation('pages');

    const categories = t('home.evidence.categories', { returnObjects: true });
    const list = Array.isArray(categories) ? categories : [];

    return (
        <section id="engineering-evidence" className="section" aria-labelledby="evidence-title">
            <div className="container-page">
                <SectionHeading
                    id="evidence-title"
                    eyebrow={t('home.evidence.eyebrow')}
                    title={t('home.evidence.title')}
                    description={t('home.evidence.description')}
                />

                <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((category, index) => (
                        <li key={category.title} className="card-surface p-5">
                            <p className="font-mono text-[0.7rem] tracking-wide text-muted">
                                {String(index + 1).padStart(2, '0')}
                            </p>
                            <h3 className="mt-3 text-[1.0625rem] font-semibold text-ink">{category.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted">{category.body}</p>
                        </li>
                    ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-2xl text-sm text-muted">{t('home.evidence.statusNote')}</p>
                    <ul className="flex flex-wrap gap-2">
                        <li>
                            <StatusBadge status="implemented" />
                        </li>
                        <li>
                            <StatusBadge status="tested" />
                        </li>
                        <li>
                            <StatusBadge status="in-progress" />
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
