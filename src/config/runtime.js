function trimTrailingSlash(value) {
    return value.replace(/\/+$/, '');
}

const apiBaseFromEnv = import.meta.env.VITE_API_BASE || '/api';
const fallbackOrigin = typeof window !== 'undefined' ? window.location.origin : '';

export const API_BASE = trimTrailingSlash(apiBaseFromEnv);
export const API_ROOT = API_BASE.endsWith('/api')
    ? API_BASE.slice(0, -4)
    : API_BASE;

const socketUrlFromEnv = import.meta.env.VITE_SOCKET_URL;
export const SOCKET_URL = socketUrlFromEnv
    ? trimTrailingSlash(socketUrlFromEnv)
    : (API_ROOT || fallbackOrigin);

export function resolveServerUrl(path = '') {
    if (!path) return path;
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${API_ROOT || fallbackOrigin}${normalizedPath}`;
}
