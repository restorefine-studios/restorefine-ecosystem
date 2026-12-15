// Converts the case-study images once, ahead of time, so the live server never has to.
// Run after adding or changing an image:  node scripts/portfolio-images.mjs
// Reads public/<path>, writes public/portfolio/images/<path>-<width>.webp and the
// width list that components/portfolio-image.tsx uses. Originals are never changed.
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Each width and the most its file may weigh, in KB
const LIMITS = { 828: 150, 1280: 250, 1920: 400, 2560: 500 };
const WIDTHS = Object.keys(LIMITS).map(Number);
// Tried in order when lossless is over the limit; the last is used even if still over
const QUALITIES = [95, 92, 90, 87, 85, 82, 80, 77, 75];
const OUT = "public/portfolio/images";
const FOLDERS = [
  "work/bigbites", "work/everestinn", "work/firangi", "work/ghurkaexpress",
  "work/himalayandineinn", "work/indianbynature", "work/masala/docs", "work/momohub",
  "work/ourhq", "work/pulp", "work/quiknest/docs", "clients/salad_club_brand_guidelines",
];

/** Lossless if it fits the limit, otherwise the best quality that does. */
async function encode(input, width) {
  const limit = LIMITS[WIDTHS.find((w) => w >= width)] * 1024;
  const pixels = await sharp(input).rotate().resize({ width }).png({ compressionLevel: 1 }).toBuffer();
  const lossless = await sharp(pixels).webp({ lossless: true, effort: 4 }).toBuffer();
  if (lossless.length <= limit) return { data: lossless, label: "lossless" };
  let best;
  for (const quality of QUALITIES) {
    best = { data: await sharp(pixels).webp({ quality, effort: 5, smartSubsample: true }).toBuffer(), label: `q${quality}` };
    if (best.data.length <= limit) return best;
  }
  return { ...best, label: `${best.label} OVER` };
}

await rm(OUT, { recursive: true, force: true });
const manifest = {};
for (const folder of FOLDERS) {
  await mkdir(path.join(OUT, folder), { recursive: true });
  for (const file of (await readdir(path.join("public", folder))).sort()) {
    if (!/\.(webp|jpe?g|png)$/i.test(file)) continue;
    const input = path.join("public", folder, file);
    const { width } = await sharp(input).metadata();
    // Never enlarge: a small original stops at its own width
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];
    const sizes = [];
    for (const w of widths) {
      const out = path.join(OUT, folder, `${path.parse(file).name}-${w}.webp`);
      const { data, label } = await encode(input, w);
      await writeFile(out, data);
      sizes.push(`${w}:${Math.round(data.length / 1024)}KB/${label}`);
    }
    manifest[`/${folder}/${file}`] = widths;
    console.log(`${folder}/${file}`, sizes.join(" "));
  }
}
await writeFile("lib/portfolio-images.json", JSON.stringify(manifest, null, 2) + "\n");
