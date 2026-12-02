import { Pool, types } from "pg";

// Dates stay as the text Postgres sends, so nothing shifts by a time zone.
types.setTypeParser(1082, (v) => v); // date
types.setTypeParser(1114, (v) => new Date(v + "Z").toISOString()); // timestamp
types.setTypeParser(1184, (v) => new Date(v).toISOString()); // timestamptz

const g = globalThis as unknown as { __sitePool?: Pool };

/** The site's database. Server only: never import this from a client component. */
export const db: Pool = (g.__sitePool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 }));
