import Image from 'next/image';

import { tx } from '../../lib/i18n';

export default function CreativeCard({ item, locale, priority = false }) {
    const ratio = item.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-square';

    return (
        <figure className="group overflow-hidden rounded-card border border-line bg-bg">
            <div className={`relative ${ratio} w-full overflow-hidden bg-surface`}>
                <Image
                    src={item.image}
                    alt={tx(item.alt, locale)}
                    fill
                    priority={priority}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 300px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                />
            </div>
            <figcaption className="border-t border-line p-4">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-teal">
                    {tx(item.category, locale)}
                </p>
                <h3 className="mt-1.5 text-[0.975rem] font-semibold text-ink">{tx(item.title, locale)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{tx(item.description, locale)}</p>
            </figcaption>
        </figure>
    );
}
