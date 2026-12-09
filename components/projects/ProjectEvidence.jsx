import { useTranslation } from 'next-i18next';

import { tx } from '../../lib/i18n';
import StatusBadge from '../ui/StatusBadge';

export default function ProjectEvidence({ items, locale }) {
    const { t } = useTranslation('common');

    return (
        <ul className="mt-4" aria-label={t('labels.evidence')}>
            {items.map((item) => (
                <li key={tx(item.title, locale)} className="border-t border-line py-4 first:border-t-0 first:pt-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="text-[0.975rem] font-semibold text-ink">{tx(item.title, locale)}</h4>
                        <StatusBadge status={item.status} />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{tx(item.description, locale)}</p>
                    {item.proof ? (
                        <p className="mt-2 font-mono text-[0.72rem] text-teal">
                            {t('labels.evidence')}: {tx(item.proof, locale)}
                        </p>
                    ) : null}
                </li>
            ))}
        </ul>
    );
}
