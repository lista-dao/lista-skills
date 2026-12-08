/**
 * Redact every URL in `text` down to protocol + host. RPC URLs often carry
 * API keys in the path, query or userinfo, so those parts become a marker.
 */
export declare function redactUrls(text: string): string;
