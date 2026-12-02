import { NextResponse } from "next/server";
import { canPreview } from "@/lib/server/auth";
import { getAnyPortfolioProject } from "@/lib/portfolio-db";
import { getAnyPost } from "@/lib/supabase";

type Ctx = { params: Promise<{ kind: string; slug: string }> };

/** A draft or published entry, for signed-in CMS users only. */
export async function GET(_request: Request, { params }: Ctx) {
  if (!(await canPreview())) return NextResponse.json({ error: "Sign in to preview" }, { status: 401 });
  const { kind, slug } = await params;
  const row = kind === "blog" ? await getAnyPost(decodeURIComponent(slug)) : kind === "portfolio" ? await getAnyPortfolioProject(decodeURIComponent(slug)) : null;
  return row
    ? NextResponse.json(row, { headers: { "Cache-Control": "no-store" } })
    : NextResponse.json({ error: "Not found" }, { status: 404 });
}
