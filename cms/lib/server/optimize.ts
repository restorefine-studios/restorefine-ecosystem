import sharp from "sharp";

/** Longest side, in pixels */
export const MAX_SIDE = 2400;
/** Lossless is used when it comes in under this */
const LOSSLESS_LIMIT = 400 * 1024;
/** Lossy images aim to stay under this */
export const TARGET = 500 * 1024;

/**
 * Turns a raster image into a WebP that looks the same as the original:
 * lossless when that's already small (logos, graphics), otherwise quality 90,
 * stepping down to 85 then 80 only if it's still over the target.
 */
export async function toWebp(input: Buffer): Promise<{ data: Buffer; lossless: boolean; quality: number }> {
  const base = () =>
    sharp(input, { animated: false, failOn: "error" })
      .rotate() // respect the camera's orientation
      .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true });

  const lossless = await base().webp({ lossless: true, effort: 5 }).toBuffer();
  if (lossless.length <= LOSSLESS_LIMIT) return { data: lossless, lossless: true, quality: 100 };

  let best = lossless;
  let quality = 100;
  for (const q of [90, 85, 80]) {
    const out = await base().webp({ quality: q, effort: 5, smartSubsample: true }).toBuffer();
    if (out.length < best.length) {
      best = out;
      quality = q;
    }
    if (out.length <= TARGET) break;
  }
  return { data: best, lossless: false, quality };
}
