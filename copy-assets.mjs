import { cpSync } from "fs";
import { resolve } from "path";

const src = resolve("src/img/works");
const dest = resolve("public/img/works");

cpSync(src, dest, { recursive: true, overwrite: true });

const videosSrc = resolve("public/videos");
const videosDest = resolve("public/videos");

if (videosSrc !== videosDest) {
  cpSync(videosSrc, videosDest, { recursive: true, overwrite: true });
}

console.log("✅ Assets copied to public/");
