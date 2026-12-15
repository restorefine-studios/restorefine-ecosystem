"use client";

import widthsBySrc from "./image-widths.json";

const WIDTHS: Record<string, number[]> = widthsBySrc;

/**
 * Every next/image on the site goes through this, set in next.config.mjs. It points
 * at the WebP files made ahead of time by scripts/convert-images.mjs, so the server
 * never converts an image. Anything not in the list (SVGs, CMS uploads, which the
 * CMS already converts, and imported files) is served exactly as it is.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const widths = WIDTHS[src];
  if (!widths) return src;
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return `/img${src.replace(/\.\w+$/, "")}-${w}.webp`;
}
