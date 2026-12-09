import { tx } from '../../lib/i18n';

/**
 * Consistent bullet list used by skills, experience and case-study sections.
 * Accepts either an array of values, or a `{ en: [], fr: [] }` object.
 */
export default function BulletList({ items, locale, className = '' }) {
    const list = Array.isArray(items) ? items : tx(items, locale);

    if (!Array.isArray(list) || list.length === 0) return null;

    return (
        <ul className={`space-y-2 ${className}`}>
            {list.map((item) => {
                const text = tx(item, locale);
                return (
                    <li key={text} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-ink">
                        <span aria-hidden="true" className="mt-[0.6rem] h-1 w-1 flex-none rounded-full bg-accent" />
                        <span>{text}</span>
                    </li>
                );
            })}
        </ul>
    );
}
