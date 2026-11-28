// Render stills for look-check
// Usage: node scripts/render-stills.mjs out/weather x_ "0,105,360,480,600,750,1000,1250,1674" 0.5
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";

if (process.env.REMOTION_TMP) {
  fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP;
}

const [prefix, framesArg, scale = "0.5"] = process.argv.slice(2);
const browserExecutable = process.platform === "win32"
  ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
  : "/usr/bin/chromium-browser";
const chromiumOptions = { gl: "angle" };
const serveUrl = await bundle({
  entryPoint: path.resolve(process.env.BRIDGE_ENTRY || "src/index.ts"),
  publicDir: path.resolve("public")
});
const composition = await selectComposition({
  serveUrl,
  id: "WeatherShort",
  browserExecutable,
  chromiumOptions
});
const onBrowserLog = (l) => { if (l.type === "error" || l.type === "warning") console.log(`[${l.type}]`, l.text.slice(0, 300)); };

for (const f of framesArg.split(",").map(Number)) {
  const t0 = Date.now();
  await renderStill({
    composition, serveUrl, frame: f,
    output: `${prefix}${f}.jpg`,
    imageFormat: "jpeg",
    jpegQuality: 88,
    scale: Number(scale),
    browserExecutable, chromiumOptions,
    timeoutInMilliseconds: 180000,
    onBrowserLog
  });
  console.log("still", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}