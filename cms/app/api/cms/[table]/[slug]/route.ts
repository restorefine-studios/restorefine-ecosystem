import { NextResponse } from "next/server";
import { currentUser, unauthorised } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { isTable, quote, writable } from "@/lib/server/tables";

type Ctx = { params: Promise<{ table: string; slug: string }> };

async function target(ctx: Ctx) {
  const { table, slug } = await ctx.params;
  return isTable(table) ? { table, slug: decodeURIComponent(slug) } : null;
}

export async function GET(_request: Request, ctx: Ctx) {
  if (!(await currentUser())) return unauthorised();
  const t = await target(ctx);
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const { rows } = await db.query(`SELECT * FROM ${quote(t.table)} WHERE slug = $1`, [t.slug]);
  return rows[0] ? NextResponse.json(rows[0]) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

/** Change only the fields sent. */
export async function PATCH(request: Request, ctx: Ctx) {
  if (!(await currentUser())) return unauthorised();
  const t = await target(ctx);
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const { names, values } = await writable(t.table, body);
  if (!names.length) return NextResponse.json({ error: "Nothing to save" }, { status: 400 });
  try {
    const { rowCount } = await db.query(
      `UPDATE ${quote(t.table)} SET ${names.map((n, i) => `${quote(n)} = $${i + 1}`).join(", ")} WHERE slug = $${names.length + 1}`,
      [...values, t.slug],
    );
    return rowCount ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (e) {
    const err = e as { code?: string; message?: string };
    if (err.code === "23505") return NextResponse.json({ error: "That slug is already used. Pick another." }, { status: 409 });
    console.error("[cms]", err.message);
    return NextResponse.json({ error: "Something went wrong saving that." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, ctx: Ctx) {
  if (!(await currentUser())) return unauthorised();
  const t = await target(ctx);
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const { rowCount } = await db.query(`DELETE FROM ${quote(t.table)} WHERE slug = $1`, [t.slug]);
  return rowCount ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
