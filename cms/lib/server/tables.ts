import { db } from "./db";

// The only tables the CMS edits. Columns are read from the database, so a
// request can only ever set real columns, and never id or created_at.
export const TABLES = {
  blog_posts: { order: "created_at DESC" },
  portfolio_projects: { order: "project_date DESC" },
} as const;
export type Table = keyof typeof TABLES;

export const isTable = (t: string): t is Table => Object.hasOwn(TABLES, t);

const cache = new Map<Table, Map<string, string>>();

/** Column name → data type, e.g. "content" → "jsonb". */
export async function columns(table: Table): Promise<Map<string, string>> {
  let cols = cache.get(table);
  if (!cols) {
    const { rows } = await db.query<{ column_name: string; data_type: string }>(
      "SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1",
      [table],
    );
    cols = new Map(rows.map((r) => [r.column_name, r.data_type]));
    cache.set(table, cols);
  }
  return cols;
}

const READ_ONLY = new Set(["id", "created_at"]);

/** The writable fields of a request body, ready for a query. */
export async function writable(table: Table, body: Record<string, unknown>) {
  const cols = await columns(table);
  const names: string[] = [];
  const values: unknown[] = [];
  for (const [k, v] of Object.entries(body)) {
    const type = cols.get(k);
    if (!type || READ_ONLY.has(k)) continue;
    names.push(k);
    // JSON columns need text; pg would otherwise send arrays as Postgres arrays
    values.push(v !== null && (type === "jsonb" || type === "json") ? JSON.stringify(v) : v);
  }
  return { names, values };
}

export const quote = (name: string) => `"${name.replace(/"/g, '""')}"`;
