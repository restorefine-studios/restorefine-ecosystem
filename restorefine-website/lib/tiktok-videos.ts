/**
 * Each client's most-viewed TikTok, played in the content page's case-study rail.
 * `id` is the number at the end of the video URL: tiktok.com/@handle/video/<id>.
 * While this list is empty the rail shows the portfolio cards instead.
 */
export type TikTokVideo = { client: string; handle: string; id: string };

export const tiktokVideos: TikTokVideo[] = [
  { client: "Himalayan Dine In", handle: "himalayandinein", id: "7665771825154034966" },
  { client: "Damasqino", handle: "damasqinoglasgow", id: "7645732593220029718" },
  { client: "Zaks", handle: "zaks.spudbox", id: "7664273713625369878" },
  { client: "Mannis", handle: "mannisuk", id: "7682030073574345987" },
  { client: "Masala", handle: "masalatakeawaycumnock", id: "7697298734689946902" },
  { client: "Spuds", handle: "spudsedinburgh", id: "7700688388243967264" },
  { client: "Blanc Events", handle: "blanceventsuk", id: "7666884578019151126" },
];

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

/** TikTok's public page for a video, or null if TikTok blocks the request. Cached for six hours. */
async function readVideoPage(handle: string, id: string): Promise<string | null> {
  try {
    const res = await fetch(`https://www.tiktok.com/@${handle}/video/${id}`, {
      headers: { "user-agent": UA, "accept-language": "en-GB,en;q=0.9" },
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(6000),
    });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

/**
 * A video's view count, read from the playCount in TikTok's public video page.
 * Gives null if TikTok blocks or changes the page, and the card then leaves the
 * count out rather than breaking the section.
 */
export async function getTikTokViews(v: TikTokVideo): Promise<number | null> {
  const m = (await readVideoPage(v.handle, v.id))?.match(/"playCount":(\d+)/);
  return m ? Number(m[1]) : null;
}

/**
 * The address of a video's cover image on TikTok's image server: the 405x720
 * "zoomCover" (about 50 KB), else the full-size cover. These links are signed
 * and expire after a few days, so they are read fresh from the cached page and
 * only ever fetched by the server (see app/api/tiktok-cover).
 */
export async function getTikTokCoverUrl(handle: string, id: string): Promise<string | null> {
  const page = await readVideoPage(handle, id);
  if (!page) return null;
  const raw = page.match(/"720":"(https:[^"]*zoomcover[^"]*)"/)?.[1] ?? page.match(/"cover":"(https:[^"]+)"/)?.[1];
  if (!raw) return null;
  const url = raw.replace(/\\u002F/g, "/").replace(/\\u0026/g, "&");
  // Only ever TikTok's own image servers
  return /^https:\/\/[a-z0-9.-]+\.tiktokcdn(-[a-z]+)?\.com\//.test(url) ? url : null;
}

/** Where the site serves a video's cover from, so visitors never load it from TikTok. */
export const tiktokCoverSrc = (v: Pick<TikTokVideo, "handle" | "id">) => `/api/tiktok-cover/${encodeURIComponent(v.handle)}/${v.id}`;

/** 194900 → "194.9K" */
export const formatViews = (n: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);
