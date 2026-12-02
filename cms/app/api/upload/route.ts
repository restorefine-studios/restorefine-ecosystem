import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { currentUser, unauthorised } from "@/lib/server/auth";
import { toWebp } from "@/lib/server/optimize";
import { safePath, TYPES } from "@/lib/server/uploads";

const MAX_BYTES = 15 * 1024 * 1024;

/** Saves an image to uploads/<bucket>/<path> and returns its /uploads link. */
export async function POST(request: Request) {
  if (!(await currentUser())) return unauthorised();
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  const bucket = String(form?.get("bucket") ?? "");
  const rel = String(form?.get("path") ?? "");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file sent" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "That image is over 15 MB." }, { status: 413 });
  const type = TYPES[path.extname(rel).toLowerCase()];
  const isSvg = type === "image/svg+xml";
  // Every photo or graphic is stored as WebP, so it's small and works everywhere
  const name = isSvg ? rel : rel.replace(/\.[A-Za-z0-9]+$/, ".webp");
  const parts = [bucket, ...name.split("/")];
  const dest = safePath(parts);
  if (!dest || bucket !== "blog-images" || !type) return NextResponse.json({ error: "That file name or type isn't allowed." }, { status: 400 });
  let data: Buffer = Buffer.from(await file.arrayBuffer());
  if (type === "image/svg+xml") {
    // The editor cleans SVGs first. Refuse anything still able to run code.
    const text = data.toString("utf8");
    if (/<script|\son[a-z]+\s*=|javascript:|<foreignObject/i.test(text)) {
      return NextResponse.json({ error: "That SVG contains scripts, so it can't be used." }, { status: 400 });
    }
  }
  if (!isSvg) {
    try {
      data = (await toWebp(data)).data;
    } catch {
      return NextResponse.json({ error: "That image couldn't be read. Try another file." }, { status: 400 });
    }
  }
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, data);
  return NextResponse.json({ url: "/uploads/" + parts.map(encodeURIComponent).join("/") });
}
