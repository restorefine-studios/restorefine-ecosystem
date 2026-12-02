// A signed login cookie. Works in the proxy and in route handlers, since it
// only uses Web Crypto. Route handlers also check the account still exists.

export const SESSION_COOKIE = "rr_preview_session";
export const SESSION_DAYS = 7;

export interface Session {
  uid: string;
  /** Changes when the password changes, which ends older sessions */
  v: string;
  exp: number;
}

const enc = new TextEncoder();

function b64url(bytes: ArrayBuffer | Uint8Array): string {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(s: string): Uint8Array {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function secret(): string {
  const s = process.env.SESSION_SECRET ?? "";
  if (s.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters");
  return s;
}

async function key() {
  return crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

/** A short fingerprint of the password hash, stored in the cookie. */
export async function passwordVersion(hash: string): Promise<string> {
  return b64url(await crypto.subtle.digest("SHA-256", enc.encode(hash))).slice(0, 16);
}

export async function signSession(s: Session): Promise<string> {
  const body = b64url(enc.encode(JSON.stringify(s)));
  const sig = b64url(await crypto.subtle.sign("HMAC", await key(), enc.encode(body)));
  return `${body}.${sig}`;
}

/** Checks the signature and expiry only. */
export async function readSession(value: string | undefined): Promise<Session | null> {
  if (!value) return null;
  const [body, sig] = value.split(".");
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), fromB64url(sig) as BufferSource, enc.encode(body));
    if (!ok) return null;
    const s = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Session;
    return typeof s.uid === "string" && typeof s.v === "string" && s.exp > Date.now() / 1000 ? s : null;
  } catch {
    return null;
  }
}
