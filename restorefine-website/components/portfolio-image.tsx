"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";
import manifest from "@/lib/portfolio-images.json";

const WIDTHS: Record<string, number[]> = manifest;

/** Picks the ready-made file for the width asked for, or the largest there is. */
function loader({ src, width }: ImageLoaderProps) {
  const widths = WIDTHS[src];
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return `/portfolio/images${src.replace(/\.\w+$/, "")}-${w}.webp`;
}

/**
 * next/image for case-study images converted ahead of time by
 * scripts/portfolio-images.mjs, so the server only hands out finished files.
 * An image the script hasn't converted yet uses the normal optimizer.
 */
export default function PortfolioImage(props: ImageProps & { src: string }) {
  return <Image {...props} loader={props.src in WIDTHS ? loader : undefined} />;
}
