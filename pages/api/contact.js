import nodemailer from 'nodemailer';

/**
 * Contact endpoint.
 *
 * Hardening applied during the migration:
 * - HTML is escaped before interpolation into emails.
 * - Header values are stripped of CR/LF to prevent header injection.
 * - TLS verification is left at the library default (never disabled).
 * - Requests are validated, size-limited and rate-limited per client IP.
 * - A hidden honeypot field silently discards bot submissions.
 * - Errors are logged server-side and never returned to the client verbatim.
 */

// Best-effort, per-instance limiter. Serverless platforms may run several
// instances, so this is abuse deterrence rather than a hard guarantee.
const RATE_LIMIT = { windowMs: 60 * 60 * 1000, max: 5 };
const attempts = new Map();

const LIMITS = {
    name: { min: 2, max: 80 },
    email: { max: 120 },
    message: { min: 15, max: 3000 },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function singleLine(value) {
    return String(value).replace(/[\r\n\t]+/g, ' ').trim();
}

function getClientIp(req) {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.length > 0) {
        return forwarded.split(',')[0].trim();
    }
    return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
    const now = Date.now();
    const entry = attempts.get(ip);

    if (!entry || now > entry.resetAt) {
        attempts.set(ip, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
        return false;
    }

    entry.count += 1;
    return entry.count > RATE_LIMIT.max;
}

function parseBody(body) {
    if (typeof body === 'string') {
        try {
            return JSON.parse(body);
        } catch (error) {
            return null;
        }
    }
    return body && typeof body === 'object' ? body : null;
}

function validate({ name, email, message }) {
    if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
        return 'invalid-types';
    }
    if (name.trim().length < LIMITS.name.min || name.trim().length > LIMITS.name.max) {
        return 'invalid-name';
    }
    if (email.length > LIMITS.email.max || !EMAIL_PATTERN.test(email.trim())) {
        return 'invalid-email';
    }
    if (message.trim().length < LIMITS.message.min || message.trim().length > LIMITS.message.max) {
        return 'invalid-message';
    }
    return null;
}

function buildTransporter() {
    const port = Number(process.env.EMAIL_PORT || 587);
    return nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port,
        secure: port === 465,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
        // No `tls.rejectUnauthorized: false`: certificate validation stays on.
    });
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
        return res.status(429).json({ error: 'Too many requests' });
    }

    const body = parseBody(req.body);
    if (!body) {
        return res.status(400).json({ error: 'Invalid request body' });
    }

    // Honeypot: real users never fill this hidden field.
    if (typeof body.company === 'string' && body.company.trim() !== '') {
        return res.status(200).json({ ok: true });
    }

    const name = singleLine(body.name || '');
    const email = singleLine(body.email || '');
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const validationError = validate({ name, email, message });
    if (validationError) {
        return res.status(400).json({ error: 'Invalid submission', reason: validationError });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
        console.error('Contact endpoint is not configured: missing EMAIL_* environment variables.');
        return res.status(503).json({ error: 'Contact form is temporarily unavailable' });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');

    try {
        const transporter = buildTransporter();

        await transporter.sendMail({
            from: `"Portfolio contact" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: singleLine(`Portfolio contact: ${name}`).slice(0, 140),
            text: `From: ${name} <${email}>\n\n${message}`,
            html: `
                <h2>New portfolio message</h2>
                <p><strong>Name:</strong> ${safeName}</p>
                <p><strong>Email:</strong> ${safeEmail}</p>
                <p><strong>Message:</strong></p>
                <p>${safeMessage}</p>
            `,
        });

        // Acknowledgement to the sender. Reply-to is the mailbox itself so a
        // reply lands in the conversation rather than at the visitor.
        await transporter.sendMail({
            from: `"Oussama Missaoui" <${process.env.EMAIL_USER}>`,
            to: email,
            replyTo: process.env.EMAIL_TO,
            subject: singleLine(`Thank you for your message, ${name}`).slice(0, 140),
            text: `Hello ${name},\n\nThank you for reaching out through my portfolio. I have received your message and will reply as soon as possible.\n\nOussama Missaoui`,
            html: `
                <p>Hello ${safeName},</p>
                <p>Thank you for reaching out through my portfolio. I have received your message and will reply as soon as possible.</p>
                <p>Oussama Missaoui</p>
            `,
        });

        return res.status(200).json({ ok: true });
    } catch (error) {
        console.error('Contact form delivery failed:', error?.message || error);
        return res.status(500).json({ error: 'Message could not be sent' });
    }
}

export const config = {
    api: {
        bodyParser: { sizeLimit: '10kb' },
    },
};
