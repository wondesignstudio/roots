import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage();
p.on("pageerror", (e) => console.log(e));
for (const [w, page] of [
  [1440, "components"],
  [390, "components"],
  [1280, "Button"],
]) {
  await p.setViewportSize({ width: w, height: 900 });
  await p.goto("http://127.0.0.1:4178/#/" + page);
  await p.waitForSelector("h1", { timeout: 5000 });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "qa/" + w + ".png" });
}
await b.close();
