import { useTranslation } from 'next-i18next';

import StatusBadge from '../ui/StatusBadge';

export function EducationCard({ item, locale }) {
    const { t } = useTranslation('common');
    const txValue = (value) => (typeof value === 'string' ? value : value[locale] || value.en);

    return (
        <article className="card flex h-full flex-col p-5">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-[1.05rem] font-semibold leading-snug text-ink">{txValue(item.degree)}</h3>
                <StatusBadge status={item.statusKey} label={txValue(item.status)} />
            </div>
            <p className="mt-2 text-sm font-medium text-ink">{txValue(item.school)}</p>
            <p className="mt-1 text-sm text-muted">{txValue(item.period)}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{txValue(item.details)}</p>
        </article>
    );
}

export function CredentialRow({ title, meta, status, statusKey = 'completed' }) {
    return (
        <li className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
            <div>
                <p className="text-sm font-medium text-ink">{title}</p>
                {meta ? <p className="text-xs text-muted">{meta}</p> : null}
            </div>
            <StatusBadge status={statusKey} label={status} />
        </li>
    );
}

export default function CredentialsPreview({ locale, education, certification }) {
    const { t: tc } = useTranslation('common');
    const txValue = (value) => (typeof value === 'string' ? value : value[locale] || value.en);

    return (
        <div className="mt-10 space-y-10">
            <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{tc('labels.education')}</h3>
                <ul className="mt-4 grid gap-4 md:grid-cols-2">
                    {education.map((item) => (
                        <li key={item.id}>
                            <EducationCard item={item} locale={locale} />
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {tc('labels.certification')}
                </h3>
                <div className="card-surface mt-4 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[0.95rem] font-semibold text-ink">{certification.name}</p>
                        <StatusBadge status={certification.statusKey} label={txValue(certification.state)} />
                    </div>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{txValue(certification.description)}</p>
                </div>
            </div>
        </div>
    );
}
