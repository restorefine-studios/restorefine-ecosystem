import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "./db";
import { passwordVersion, readSession, SESSION_COOKIE } from "../session";

/** The signed-in CMS user, checked against the database, or null. */
export async function currentUser(): Promise<{ id: string; email: string } | null> {
  const s = await readSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!s) return null;
  const { rows } = await db.query<{ id: string; email: string; password_hash: string }>(
    "SELECT id, email, password_hash FROM cms_users WHERE id = $1",
    [s.uid],
  );
  const u = rows[0];
  if (!u || (await passwordVersion(u.password_hash)) !== s.v) return null;
  return { id: u.id, email: u.email };
}

export function unauthorised() {
  return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
}
