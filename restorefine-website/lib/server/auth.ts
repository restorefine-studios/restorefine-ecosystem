import { cookies } from "next/headers";
import { db } from "./db";
import { passwordVersion, readSession, SESSION_COOKIE } from "../session";

/** True when a CMS user is signed in to preview, checked against the database. */
export async function canPreview(): Promise<boolean> {
  const s = await readSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!s) return false;
  const { rows } = await db.query<{ password_hash: string }>("SELECT password_hash FROM cms_users WHERE id = $1", [s.uid]);
  return !!rows[0] && (await passwordVersion(rows[0].password_hash)) === s.v;
}
