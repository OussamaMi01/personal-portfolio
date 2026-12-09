import { useTranslation } from 'next-i18next';

import { microsoftFocus } from '../../data/skills';
import { tx } from '../../lib/i18n';
import SectionHeading from '../ui/SectionHeading';

export default function MicrosoftSecurityFocus({ locale }) {
    const { t } = useTranslation('pages');

    return (
        <section className="section" aria-labelledby="microsoft-title">
            <div className="container-page">
                <div className="overflow-hidden rounded-card bg-dark text-white">
                    <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                        <div>
                            <p className="eyebrow !text-white/60">{t('home.microsoft.eyebrow')}</p>
                            <h2
                                id="microsoft-title"
                                className="mt-4 text-[1.6rem] font-semibold leading-tight tracking-tight sm:text-[1.9rem]"
                            >
                                {tx(microsoftFocus.title, locale)}
                            </h2>
                            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
                                {tx(microsoftFocus.description, locale)}
                            </p>
                            <p className="mt-5 max-w-xl border-l-2 border-teal/70 pl-4 text-xs leading-relaxed text-white/60">
                                {tx(microsoftFocus.note, locale)}
                            </p>
                        </div>

                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {microsoftFocus.topics.map((topic) => (
                                <li
                                    key={topic.name}
                                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                                >
                                    <p className="text-sm font-medium text-white">{topic.name}</p>
                                    <p className="mt-1 text-[0.7rem] uppercase tracking-[0.12em] text-teal">
                                        {tx(topic.status, locale)}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
