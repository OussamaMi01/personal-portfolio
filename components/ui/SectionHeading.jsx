import { tx } from '../../lib/i18n';

/**
 * Section heading used across every page.
 * `id` is attached so sections can be linked directly and referenced by aria-labelledby.
 */
export default function SectionHeading({ eyebrow, title, description, locale, id, align = 'left' }) {
    const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

    return (
        <div className={`flex flex-col gap-4 ${alignment} ${align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-3xl'}`}>
            {eyebrow ? <p className="eyebrow">{tx(eyebrow, locale)}</p> : null}
            <h2 id={id} className="text-[1.75rem] leading-tight font-semibold tracking-tight text-ink sm:text-[2.1rem] lg:text-[2.35rem]">
                {tx(title, locale)}
            </h2>
            {description ? (
                <p className="text-[1.0625rem] leading-relaxed text-muted">{tx(description, locale)}</p>
            ) : null}
        </div>
    );
}
