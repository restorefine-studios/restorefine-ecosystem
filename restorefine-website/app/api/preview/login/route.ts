import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { passwordVersion, SESSION_COOKIE, SESSION_DAYS, signSession } from "@/lib/session";

// Compared against when the email is unknown, so both cases take as long
let dummy: string | undefined;
const dummyHash = () => (dummy ??= bcrypt.hashSync("not-a-real-password", 10));

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password || password.length > 200) {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }
  const { rows } = await db.query<{ id: string; password_hash: string }>(
    "SELECT id, password_hash FROM cms_users WHERE lower(email) = $1",
    [email],
  );
  const user = rows[0];
  const ok = await bcrypt.compare(password, user?.password_hash ?? dummyHash());
  if (!user || !ok) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400;
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await signSession({ uid: user.id, v: await passwordVersion(user.password_hash), exp }), {
    httpOnly: true,
    sameSite: "lax",
    // HTTPS only in production. COOKIE_SECURE=false is for testing over plain http.
    secure: process.env.NODE_ENV === "production" && process.env.COOKIE_SECURE !== "false",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return res;
}
