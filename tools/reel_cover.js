// Reel-Titelbild rendern: node tools/reel_cover.js vorlagen/reel-cover/r04.json out/r04/reel04-cover.png
// Bildpfade in der JSON sind relativ zum Repo. Schreibt zusätzlich <ziel>-grid-3x4.png (Ausschnitt fürs Profil-Grid).
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

(async () => {
  const [, , konfig, ziel] = process.argv;
  if (!konfig || !ziel) throw new Error("Aufruf: node tools/reel_cover.js <konfig.json> <ziel.png>");
  const repo = path.resolve(__dirname, "..");
  const k = JSON.parse(fs.readFileSync(konfig, "utf8"));
  const datei = (p) => "file://" + path.resolve(repo, p);
  k.hintergrund = datei(k.hintergrund);
  k.objekt.bild = datei(k.objekt.bild);

  const b = await chromium.launch({ args: ["--allow-file-access-from-files"] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.addInitScript((c) => { window.COVER = c; }, k);
  await p.goto(datei("vorlagen/reel-cover/cover.html"));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  fs.mkdirSync(path.dirname(ziel), { recursive: true });
  await (await p.$("#c")).screenshot({ path: ziel });
  // 3:4-Ausschnitt (y 240–1680)
  await p.screenshot({ path: ziel.replace(/\.png$/, "-grid-3x4.png"), clip: { x: 0, y: 240, width: 1080, height: 1440 } });
  await b.close();
  console.log("ok", ziel);
})();
