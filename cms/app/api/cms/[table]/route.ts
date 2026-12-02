import { NextResponse } from "next/server";
import { currentUser, unauthorised } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { columns, isTable, quote, TABLES, writable } from "@/lib/server/tables";

type Ctx = { params: Promise<{ table: string }> };

function failure(e: unknown) {
  const err = e as { code?: string; message?: string };
  if (err.code === "23505") return NextResponse.json({ error: "That slug is already used. Pick another." }, { status: 409 });
  console.error("[cms]", err.message);
  return NextResponse.json({ error: "Something went wrong saving that." }, { status: 500 });
}

/** List rows. ?fields=a,b limits the columns. ?count=1 returns only the count. */
export async function GET(request: Request, { params }: Ctx) {
  if (!(await currentUser())) return unauthorised();
  const { table } = await params;
  if (!isTable(table)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const url = new URL(request.url);
  if (url.searchParams.get("count")) {
    const { rows } = await db.query<{ n: number }>(`SELECT COUNT(*)::int AS n FROM ${quote(table)}`);
    return NextResponse.json({ count: rows[0].n });
  }
  const cols = await columns(table);
  const asked = (url.searchParams.get("fields") ?? "").split(",").map((f) => f.trim()).filter((f) => cols.has(f));
  const list = asked.length ? asked.map(quote).join(", ") : "*";
  const { rows } = await db.query(`SELECT ${list} FROM ${quote(table)} ORDER BY ${TABLES[table].order}`);
  return NextResponse.json(rows);
}

/** Add a row. */
export async function POST(request: Request, { params }: Ctx) {
  if (!(await currentUser())) return unauthorised();
  const { table } = await params;
  if (!isTable(table)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const { names, values } = await writable(table, body);
  if (!names.length) return NextResponse.json({ error: "Nothing to save" }, { status: 400 });
  try {
    const { rows } = await db.query(
      `INSERT INTO ${quote(table)} (${names.map(quote).join(", ")}) VALUES (${names.map((_, i) => `$${i + 1}`).join(", ")}) RETURNING *`,
      values,
    );
    return NextResponse.json(rows[0], { status: 201 });
  } catch (e) {
    return failure(e);
  }
}
