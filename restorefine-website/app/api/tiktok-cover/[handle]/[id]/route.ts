import { getTikTokCoverUrl } from "@/lib/tiktok-videos";

type Ctx = { params: Promise<{ handle: string; id: string }> };

/**
 * A TikTok's cover image, served from this site. Browsers that block TikTok as a
 * tracker (Firefox strict and private windows, Brave, ad blockers) would block the
 * image on TikTok's own servers too. The bytes are passed through as they are,
 * never converted, and kept for a day.
 */
export async function GET(_request: Request, { params }: Ctx) {
  const { handle, id } = await params;
  if (!/^\d{8,25}$/.test(id) || !/^[\w.]{1,40}$/.test(handle)) return new Response(null, { status: 404 });

  const url = await getTikTokCoverUrl(handle, id);
  if (!url) return new Response(null, { status: 404, headers: { "Cache-Control": "public, max-age=600" } });

  try {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/")) return new Response(null, { status: 404, headers: { "Cache-Control": "public, max-age=600" } });
    return new Response(res.body, {
      headers: { "Content-Type": type, "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" },
    });
  } catch {
    return new Response(null, { status: 404, headers: { "Cache-Control": "public, max-age=600" } });
  }
}
