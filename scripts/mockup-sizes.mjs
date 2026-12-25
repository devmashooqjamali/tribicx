// Writes the width and height of every portfolio picture to app/lib/mockup-sizes.json,
// so the project pages can show each picture in its own shape without a layout jump.
// Run it after adding or changing pictures in public/assets/img/portfolio: npm run mockup-sizes
import { readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import sharp from "sharp";

const root = "public/assets/img/portfolio";
const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

const sizes = {};
for (const file of files(root).filter((f) => /\.(webp|png|jpe?g|avif)$/i.test(f)).sort()) {
  const { width, height } = await sharp(file).metadata();
  sizes["/" + relative("public", file).replaceAll("\\", "/")] = [width, height];
}
writeFileSync("app/lib/mockup-sizes.json", JSON.stringify(sizes, null, 2) + "\n");
console.log(`Saved sizes of ${Object.keys(sizes).length} pictures`);
