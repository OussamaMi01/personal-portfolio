import { useTranslation } from 'next-i18next';

// Colour is never the only signal: every badge renders its status as text too.
const STYLES = {
    implemented: 'border-teal/30 bg-teal/5 text-[#0e7490]',
    tested: 'border-accent/35 bg-accent-soft text-accent-strong',
    'in-progress': 'border-amber-300/70 bg-amber-50 text-amber-800',
    planned: 'border-line bg-surface text-muted',
    completed: 'border-teal/30 bg-teal/5 text-[#0e7490]',
};

export default function StatusBadge({ status = 'implemented', label, className = '' }) {
    const { t } = useTranslation('common');
    const style = STYLES[status] || STYLES.planned;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.72rem] font-semibold tracking-wide ${style} ${className}`}
        >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            {label || t(`status.${status}`, status)}
        </span>
    );
}
