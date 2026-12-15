// Converts the site's images to WebP once, on your own machine, so the live server
// never converts anything. Run after adding or changing an image in public/:
//   node scripts/convert-images.mjs
// It finds every public/ image the code mentions, writes public/img/<path>-<width>.webp
// and lists the widths in lib/image-widths.json, which lib/image-loader.ts reads.
// Originals are never changed. Images already converted are skipped; --all redoes them.
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Each width and the most its file may weigh, in KB
const LIMITS = { 384: 60, 828: 150, 1280: 250, 1920: 400, 2560: 500 };
const WIDTHS = Object.keys(LIMITS).map(Number);
// Tried in order when lossless is over the limit; the last is used even if still over
const QUALITIES = [95, 92, 90, 87, 85, 82, 80, 77, 75];
// Being lighter than the original is never worth dropping below this
const GOOD = 85;
// Images only ever shown small
const MAX_WIDTH = { "/clients/gurhka-express-logo.png": 1080 };
const OUT = "public/img";
const CODE = ["app", "blocks", "components", "lib", "data"];
// Folders whose file names are built in code, so a search can't find them
const FOLDERS = ["work/masala/docs", "work/quiknest/docs", "clients/salad_club_brand_guidelines"];
// Link-preview images and icons are used as they are
const SKIP = /^\/(image-og|apple-touch-icon|portfolio\/|uploads\/|img\/)/;
const RASTER = /\.(webp|jpe?g|png)$/i;
const redo = process.argv.includes("--all");

async function findImages() {
  const found = new Set();
  for (const dir of CODE) {
    for (const file of await readdir(dir, { recursive: true })) {
      if (!/\.(tsx?|json|css)$/.test(file) || file === "image-widths.json") continue;
      const text = await readFile(path.join(dir, file), "utf8");
      for (const [, src] of text.matchAll(/["'`(](?:@\/public)?(\/[^"'`()\n]+?\.(?:webp|jpe?g|png))/gi)) found.add(src);
    }
  }
  for (const folder of FOLDERS) {
    for (const file of await readdir(path.join("public", folder))) if (RASTER.test(file)) found.add(`/${folder}/${file}`);
  }
  return [...found].filter((src) => !SKIP.test(src) && existsSync(`public${src}`)).sort();
}

/**
 * Lossless if it fits the limit, otherwise the best quality that does. A WebP that is
 * already small enough is used untouched, and no file outweighs its original unless
 * that would cost visible quality.
 */
async function encode(input, width) {
  const original = await readFile(input);
  const meta = await sharp(original).metadata();
  const max = LIMITS[WIDTHS.find((w) => w >= width)] * 1024;
  const limit = Math.min(max, original.length);
  const pixels = await sharp(original).rotate().resize({ width }).png({ compressionLevel: 1 }).toBuffer();
  const lossless = await sharp(pixels).webp({ lossless: true, effort: 4 }).toBuffer();
  if (lossless.length <= limit) return { data: lossless, label: "lossless" };
  if (meta.format === "webp" && meta.width <= 2560 && original.length <= limit) return { data: original, label: "original" };
  let best;
  for (const quality of QUALITIES) {
    best = { data: await sharp(pixels).webp({ quality, effort: 5, smartSubsample: true }).toBuffer(), label: `q${quality}` };
    if (best.data.length <= (quality > GOOD ? limit : max)) return best;
  }
  return { ...best, label: `${best.label} OVER` };
}

const manifest = {};
const keep = new Set();
for (const src of await findImages()) {
  const input = `public${src}`;
  const { width } = await sharp(input).metadata();
  // Never enlarge: a small original stops at its own width
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width, MAX_WIDTH[src] ?? Infinity)))];
  const made = [];
  for (const w of widths) {
    const out = `${OUT}${src.replace(RASTER, "")}-${w}.webp`;
    if (keep.has(out)) throw new Error(`Two images share the name ${src}; rename one`);
    keep.add(out);
    const fresh = !redo && existsSync(out) && (await stat(out)).mtimeMs >= (await stat(input)).mtimeMs;
    if (fresh) continue;
    const { data, label } = await encode(input, w);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, data);
    made.push(`${w}:${Math.round(data.length / 1024)}KB/${label}`);
  }
  manifest[src] = widths;
  if (made.length) console.log(src, made.join(" "));
}
// Drop files whose original is gone or no longer used
for (const file of await readdir(OUT, { recursive: true })) {
  const full = path.join(OUT, file);
  if (full.endsWith(".webp") && !keep.has(full)) await rm(full);
}
await writeFile("lib/image-widths.json", `{\n${Object.entries(manifest).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n")}\n}\n`);
console.log(`${Object.keys(manifest).length} images, ${keep.size} files`);
