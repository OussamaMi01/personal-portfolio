/**
 * Restrained entrance animation implemented with CSS only, so no animation
 * library ships to the browser. `prefers-reduced-motion` is handled globally in
 * globals.css, which collapses all animation durations.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
    return (
        <div className={`reveal ${className}`} style={delay ? { animationDelay: `${delay}ms` } : undefined}>
            {children}
        </div>
    );
}
