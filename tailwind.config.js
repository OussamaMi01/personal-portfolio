/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,jsx,ts,tsx}',
        './components/**/*.{js,jsx,ts,tsx}',
        './app/**/*.{js,jsx,ts,tsx}',
        './lib/**/*.{js,jsx}',
        './data/**/*.{js,jsx}',
    ],
    theme: {
        extend: {
            colors: {
                bg: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
                surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
                ink: 'rgb(var(--color-text-rgb) / <alpha-value>)',
                muted: 'rgb(var(--color-muted-rgb) / <alpha-value>)',
                line: 'rgb(var(--color-border-rgb) / <alpha-value>)',
                accent: {
                    DEFAULT: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
                    strong: 'rgb(var(--color-accent-strong-rgb) / <alpha-value>)',
                    soft: 'rgb(var(--color-accent-soft-rgb) / <alpha-value>)',
                },
                teal: 'rgb(var(--color-accent-2-rgb) / <alpha-value>)',
                dark: 'rgb(var(--color-dark-rgb) / <alpha-value>)',
            },
            fontFamily: {
                sans: ['General Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
            },
            maxWidth: {
                content: 'var(--content-width)',
            },
            borderRadius: {
                card: 'var(--radius)',
            },
        },
    },
    plugins: [],
};
