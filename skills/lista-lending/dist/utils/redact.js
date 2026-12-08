const URL_PATTERN = /\b[a-z][a-z0-9+.-]*:\/\/[^\s"'<>]+/gi;
/**
 * Redact every URL in `text` down to protocol + host. RPC URLs often carry
 * API keys in the path, query or userinfo, so those parts become a marker.
 */
export function redactUrls(text) {
    return text.replace(URL_PATTERN, (match) => {
        const raw = match.replace(/[.,;:)\]]+$/, "");
        const trailing = match.slice(raw.length);
        try {
            const url = new URL(raw);
            const hasSecretParts = url.username || url.password || url.pathname.length > 1 || url.search || url.hash;
            return `${url.protocol}//${url.host}${hasSecretParts ? "/<redacted>" : ""}${trailing}`;
        }
        catch {
            return `<redacted-url>${trailing}`;
        }
    });
}
