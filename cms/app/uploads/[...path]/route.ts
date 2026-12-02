import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { safePath, TYPES } from "@/lib/server/uploads";

type Ctx = { params: Promise<{ path: string[] }> };

/** Serves uploaded images. Nothing outside the uploads folder can be read. */
export async function GET(_request: Request, { params }: Ctx) {
  const parts = (await params).path.map((p) => decodeURIComponent(p));
  const file = safePath(parts);
  if (!file) return new Response("Not found", { status: 404 });
  try {
    if (!(await stat(file)).isFile()) throw new Error();
    const body = await readFile(file);
    return new Response(new Uint8Array(body), {
      headers: {
        "Content-Type": TYPES[path.extname(file).toLowerCase()],
        "Cache-Control": "public, max-age=86400",
        "X-Content-Type-Options": "nosniff",
        // An SVG opened on its own can't run anything
        "Content-Security-Policy": "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
