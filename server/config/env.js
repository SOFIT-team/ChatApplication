let hasWarnedAboutJwtSecret = false;

function warnAboutFallbackSecret() {
    if (hasWarnedAboutJwtSecret) return;
    hasWarnedAboutJwtSecret = true;
    console.warn('JWT_SECRET is not set. Using a development fallback secret; set server/.env for production.');
}

function splitCsv(value) {
    if (!value) return [];
    return value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
}

function normalizeOrigin(origin) {
    if (!origin) return null;
    try {
        return new URL(origin).origin;
    } catch {
        return null;
    }
}

function uniqueOrigins(origins) {
    return [...new Set(origins.filter(Boolean))];
}

export function getJwtSecret() {
    if (process.env.JWT_SECRET) {
        return process.env.JWT_SECRET;
    }

    warnAboutFallbackSecret();
    return 'dreamschat-dev-secret-change-me';
}

export function getJwtExpiresIn() {
    return process.env.JWT_EXPIRES_IN || '7d';
}

export function getClientUrl() {
    return getAllowedOrigins()[0] || 'http://localhost:5174';
}

export function getAllowedOrigins() {
    const originFromVercelUrl = process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : null;

    const configured = [
        process.env.CLIENT_URL,
        process.env.FRONTEND_URL,
        originFromVercelUrl,
        ...splitCsv(process.env.CLIENT_URLS),
    ];

    const normalizedConfigured = configured
        .map(normalizeOrigin)
        .filter(Boolean);

    const defaultLocal = [
        'http://localhost:5174',
        'http://127.0.0.1:5174',
    ];

    return uniqueOrigins([
        ...normalizedConfigured,
        ...defaultLocal,
    ]);
}

export function getUploadDir() {
    return process.env.UPLOAD_DIR || 'uploads';
}

export function getPort() {
    return Number(process.env.PORT) || 5000;
}
