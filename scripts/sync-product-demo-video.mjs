import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();
const config = readFileSync(join(root, "src/config/productDemo.ts"), "utf8");
const available = /export const productDemoAvailable = true\b/.test(config);
const archive = join(root, "media/marketing/v1/coompass-demo.mp4");
const publicVideo = join(root, "public/videos/marketing/v1/coompass-demo.mp4");
const distVideo = join(root, "dist/videos/marketing/v1/coompass-demo.mp4");

if (!existsSync(archive)) {
  throw new Error(`Missing archived product demo video: ${archive}`);
}

if (available) {
  mkdirSync(dirname(distVideo), { recursive: true });
  copyFileSync(archive, distVideo);
  console.log("Published product demo video to dist.");
} else {
  if (existsSync(publicVideo)) rmSync(publicVideo);
  if (existsSync(distVideo)) rmSync(distVideo);
  console.log("Product demo video remains archived and unpublished.");
}
