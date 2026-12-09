'use client';

import { useState } from 'react';
import { useTranslation } from 'next-i18next';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactForm() {
    const { t } = useTranslation('pages');
    const { t: tc } = useTranslation('common');
    const [state, setState] = useState({ status: 'idle', message: '' });

    async function handleSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const email = String(data.get('email') || '').trim();
        const message = String(data.get('message') || '').trim();
        const company = String(data.get('company') || '');

        if (!name || !email || !message) {
            setState({ status: 'error', message: t('contact.errorRequired') });
            return;
        }
        if (!EMAIL_PATTERN.test(email)) {
            setState({ status: 'error', message: t('contact.errorEmail') });
            return;
        }
        if (message.length < 15) {
            setState({ status: 'error', message: t('contact.errorMessage') });
            return;
        }

        setState({ status: 'sending', message: '' });

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message, company }),
            });

            if (!response.ok) {
                setState({ status: 'error', message: t('contact.errorGeneric') });
                return;
            }

            setState({ status: 'success', message: t('contact.success') });
            form.reset();
        } catch (error) {
            setState({ status: 'error', message: t('contact.errorGeneric') });
        }
    }

    const isSending = state.status === 'sending';

    return (
        <form onSubmit={handleSubmit} noValidate className="card p-5 sm:p-6">
            <h3 className="text-[1.05rem] font-semibold text-ink">{t('contact.formTitle')}</h3>
            <p className="mt-1 text-sm text-muted">{t('contact.formNote')}</p>

            <div className="mt-5 space-y-4">
                <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                        {t('contact.nameLabel')} <span className="text-muted">*</span>
                    </label>
                    <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={80}
                        placeholder={t('contact.namePlaceholder')}
                        aria-describedby="contact-name-help"
                        className="mt-1.5 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-muted/70"
                    />
                    <p id="contact-name-help" className="sr-only">
                        {t('contact.nameLabel')}
                    </p>
                </div>

                <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                        {t('contact.emailLabel')} <span className="text-muted">*</span>
                    </label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={120}
                        placeholder={t('contact.emailPlaceholder')}
                        className="mt-1.5 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-muted/70"
                    />
                </div>

                <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                        {t('contact.messageLabel')} <span className="text-muted">*</span>
                    </label>
                    <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        maxLength={3000}
                        placeholder={t('contact.messagePlaceholder')}
                        aria-describedby="contact-privacy"
                        className="mt-1.5 w-full resize-y rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-muted/70"
                    />
                    <p id="contact-privacy" className="mt-1.5 text-xs text-muted">
                        {t('contact.privacyNote')}
                    </p>
                </div>

                {/* Honeypot: hidden from users and assistive technology, used to reject bots. */}
                <div aria-hidden="true" className="hidden">
                    <label htmlFor="contact-company">Company</label>
                    <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-primary" disabled={isSending}>
                    {isSending ? tc('actions.sending') : tc('actions.sendMessage')}
                </button>
                <p className="text-xs text-muted">{t('contact.responseNote')}</p>
            </div>

            <div aria-live="polite" role="status" className="mt-4 min-h-[1.25rem]">
                {state.message ? (
                    <p
                        className={`rounded-lg border px-3 py-2 text-sm ${
                            state.status === 'success'
                                ? 'border-teal/30 bg-teal/5 text-[#0e7490]'
                                : 'border-red-200 bg-red-50 text-red-700'
                        }`}
                    >
                        {state.message}
                    </p>
                ) : null}
            </div>
        </form>
    );
}
