import path from "node:path";

/** Where uploaded images live. Shared with the website on the server. */
export const UPLOADS_DIR = path.resolve(process.env.UPLOADS_DIR ?? path.join(process.cwd(), "uploads"));

export const TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

const SAFE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,150}$/;

/** A file path inside UPLOADS_DIR, or null if the parts are unsafe. */
export function safePath(parts: string[]): string | null {
  if (!parts.length || parts.length > 6 || parts.some((p) => !SAFE.test(p) || p.includes(".."))) return null;
  if (!TYPES[path.extname(parts[parts.length - 1]).toLowerCase()]) return null;
  const full = path.resolve(UPLOADS_DIR, ...parts);
  return full.startsWith(UPLOADS_DIR + path.sep) ? full : null;
}
