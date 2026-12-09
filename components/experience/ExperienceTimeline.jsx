import { useTranslation } from 'next-i18next';

import { experience } from '../../data/experience';
import { tx } from '../../lib/i18n';
import StatusBadge from '../ui/StatusBadge';
import { TechnologyTags } from '../ui/TechnologyTag';

export default function ExperienceTimeline({ locale, compact = false }) {
    const { t } = useTranslation('common');

    return (
        <ol className="relative mt-10 space-y-8 border-l border-line pl-6 sm:pl-8" aria-label={t('a11y.timeline')}>
            {experience.map((item) => (
                <li key={item.id} className="relative">
                    <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent sm:-left-[39px]"
                    />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="text-[1.15rem] font-semibold text-ink">{tx(item.role, locale)}</h3>
                        <StatusBadge status="completed" label={t('status.completed')} />
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink">{item.company}</p>
                    <p className="mt-0.5 text-sm text-muted">
                        {tx(item.period, locale)} · {tx(item.duration, locale)} · {tx(item.location, locale)}
                    </p>

                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{tx(item.summary, locale)}</p>

                    {!compact ? (
                        <ul className="mt-4 space-y-1.5">
                            {tx(item.responsibilities, locale).map((line) => (
                                <li key={line} className="flex gap-2 text-sm text-ink">
                                    <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 flex-none rounded-full bg-muted" />
                                    <span>{line}</span>
                                </li>
                            ))}
                        </ul>
                    ) : null}

                    <TechnologyTags items={item.technologies} className="mt-4" />

                    {!compact ? (
                        <p className="mt-4 max-w-3xl rounded-lg border border-line bg-surface p-3 text-xs leading-relaxed text-muted">
                            {tx(item.note, locale)}
                        </p>
                    ) : null}
                </li>
            ))}
        </ol>
    );
}
