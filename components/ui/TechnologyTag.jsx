export default function TechnologyTag({ name }) {
    return <span className="tag">{name}</span>;
}

export function TechnologyTags({ items = [], className = '' }) {
    if (!items.length) return null;
    return (
        <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Technologies">
            {items.map((item) => (
                <li key={item}>
                    <TechnologyTag name={item} />
                </li>
            ))}
        </ul>
    );
}
