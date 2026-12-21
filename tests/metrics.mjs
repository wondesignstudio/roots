import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { unzipSync } from "fflate";

const bundle = unzipSync(readFileSync("public/roots-static.zip"));
for (const file of [
  "index.html",
  "roots.css",
  "google-g.png",
  "marker.html",
  "chart.html",
  "google.html",
  "data.json",
  "demo.js",
  "leaflet.js",
])
  assert(bundle[file]?.length, file);
const server = process.env.GUIDE_URL
  ? null
  : await preview({ preview: { port: 0, host: "127.0.0.1", open: false } });
const base =
  process.env.GUIDE_URL ||
  "http://127.0.0.1:" + server.httpServer.address().port + "/";
mkdirSync("qa", { recursive: true });
const errors = [];
try {
  for (const engine of [chromium, webkit]) {
    const b = await engine.launch();
    try {
      for (const width of [320, 360, 1440]) {
        const p = await b.newPage({
          viewport: { width, height: 960 },
          reducedMotion: "reduce",
        });
        p.setDefaultTimeout(10000);
        p.on("pageerror", (e) => errors.push(e.message));
        const fits = async () =>
          assert(
            await p.evaluate(
              () =>
                document.documentElement.scrollWidth <= innerWidth &&
                [
                  ...document.querySelectorAll(
                    ".roots-marker > span:first-child,.roots-bars-chart,.roots-google",
                  ),
                ].every((el) => el.scrollWidth <= el.clientWidth + 1),
            ),
            p.url() + " @" + width,
          );
        await p.goto(base + "recipes.html");
        await p.evaluate(() => document.fonts.ready);
        await fits();
        assert(
          await p.evaluate(
            () =>
              document.fonts.check('500 14px "Google Sans"') &&
              getComputedStyle(
                document.querySelector(".roots-google-g"),
              ).backgroundImage.includes("data:image/png"),
          ),
        );
        if (engine === chromium)
          await p.screenshot({
            path: "qa/roots-" + width + ".png",
            fullPage: true,
          });
        const pin = p.getByRole("button", { name: "중앙 수영장" });
        const cluster = p.getByRole("button", { name: "12곳 보기" });
        for (const marker of [
          pin,
          cluster,
          p.getByRole("button", { name: "128곳 보기" }),
        ]) {
          const rect = await marker.boundingBox();
          assert(rect.width >= 44 && rect.height >= 44);
        }
        await pin.press("Enter");
        await p.locator("dialog[open]").waitFor();
        await p.keyboard.press("Escape");
        await p.waitForSelector(".roots-marker:focus-visible");
        assert(await pin.evaluate((el) => el === document.activeElement));
        await cluster.click();
        assert.equal(await cluster.getAttribute("data-action"), "list");
        await cluster.click();
        assert.equal(await p.locator("dialog li").count(), 12);
        await p.locator("dialog button").click();
        await p.waitForSelector(".roots-marker[data-kind=cluster]:focus");
        assert.equal(await p.locator(".roots-bars-values li").count(), 7);
        await p.selectOption("#days", "28");
        await p.selectOption("#metric", "조회");
        assert.equal(await p.locator(".roots-bars-values li").count(), 28);
        assert.equal(
          await p.locator(".roots-bars-values [aria-current=date]").count(),
          1,
        );
        const body = await p.locator("#BarChart").innerText();
        for (const text of [
          "28일 조회",
          "0건",
          "누락",
          "수집 전",
          "175 / 280 · 62.5%",
          "0 / 0 · —",
          "0 / 280 · 0%",
        ])
          assert(body.includes(text), text);
        await fits();
        const login = p.getByRole("button", { name: "Google로 계속하기" });
        assert(
          await login.evaluate(
            (el) =>
              el.clientHeight === 40 &&
              el.querySelector("span:nth-child(2)").offsetHeight === 20,
          ),
        );
        for (const result of ["취소", "실패"]) {
          await p.selectOption("#outcome", result);
          await login.press("Enter");
          assert(await login.isDisabled());
          assert.equal(await login.getAttribute("aria-busy"), "true");
          await p.waitForSelector(".roots-google:enabled");
          assert((await p.innerText("#result")).includes(result));
        }
        const visit = async (name) => {
          await p.goto(base + "#/" + name);
          await p.waitForFunction(
            (n) => document.querySelector("h1")?.textContent === n,
            name,
          );
        };
        await visit("MapMarker");
        assert.equal(
          await p.locator(".metric-specimens [data-specimen]").count(),
          8,
        );
        await fits();
        for (const count of ["2", "12", "999"]) {
          await p.selectOption("#ctl-markerCount", count);
          assert.equal(
            await p
              .locator(".play [data-kind=cluster]")
              .getAttribute("aria-label"),
            count + "곳 보기",
          );
          await fits();
        }
        await p.locator(".play [data-kind=pin]").press("Enter");
        await p.locator(".marker-result button").press("Escape");
        assert(
          await p
            .locator(".play [data-kind=pin]")
            .evaluate((el) => el === document.activeElement),
        );
        await visit("BarChart");
        assert.equal(
          await p.locator(".metric-specimens [data-specimen]").count(),
          3,
        );
        await fits();
        await p.selectOption("#ctl-days", "28");
        assert.equal(
          await p.locator(".play .roots-bars-values li").count(),
          28,
        );
        await fits();
        await p.selectOption("#ctl-chartMode", "항목별 가로");
        await p.locator(".play .roots-bars-compare").waitFor();
        await fits();
        await visit("GoogleSignInButton");
        assert.equal(
          await p.locator(".metric-specimens [data-specimen]").count(),
          6,
        );
        await fits();
        await p.locator("#ctl-loading").press("Space");
        await p.locator(".play .roots-google:disabled").waitFor();
        await p.locator("#ctl-loading").press("Space");
        await p.locator(".play .roots-google:enabled").waitFor();
        await fits();
        console.log(engine.name(), width, "static and React OK");
        await p.close();
      }
    } finally {
      await b.close();
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await server?.close();
}
