import { chromium, webkit } from "playwright";
import { preview } from "vite";
import { readFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import { unzipSync } from "fflate";

const local = !process.env.GUIDE_URL;
const server = local
  ? await preview({ preview: { port: 0, host: "127.0.0.1", open: false } })
  : null;
const base =
  process.env.GUIDE_URL ||
  "http://127.0.0.1:" + server.httpServer.address().port + "/";
const expected =
  "https://raw.githubusercontent.com/wondesignstudio/roots/main/public/llms-full.txt";
const read = (name) => readFileSync("public/" + name);
const { components, version, principles } = JSON.parse(read("registry.json"));
const full = read("llms-full.txt").toString();
for (const c of components) assert.ok(full.includes(c.example), c.name);
assert.equal(principles.rules.length, 7);
for (const { title, example } of principles.rules) {
  assert.ok(full.includes(title) && full.includes(example), title);
}
mkdirSync("qa", { recursive: true });
try {
  for (const engine of [chromium, webkit]) {
    const b = await engine.launch();
    try {
      const chrome = engine === chromium;
      const p = await b.newPage({
        permissions: chrome ? ["clipboard-read", "clipboard-write"] : [],
        acceptDownloads: true,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(String(e)));
      p.setDefaultTimeout(12000);
      await p.setViewportSize({ width: 320, height: 880 });
      await p.goto(base + "#/start");
      const section = p.getByRole("region", { name: principles.heading });
      await section.waitFor();
      for (const { title, example } of principles.rules) {
        const toggle = section.getByRole("button", { name: title });
        if ((await toggle.getAttribute("aria-expanded")) === "false")
          await toggle.press("Enter");
        assert.equal(await toggle.getAttribute("aria-expanded"), "true");
        await section.getByText(example, { exact: true }).waitFor();
      }
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await p.goto(base + "#/guide");
      const copy = p.getByRole("button", { name: "AI용 링크 복사" });
      await copy.waitFor();
      await p.evaluate(() => document.fonts.ready);
      for (const width of [320, 390, 768, 1440]) {
        await p.setViewportSize({ width, height: 880 });
        assert.ok(
          await p.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              [...document.querySelectorAll(".guide-actions > *")].every(
                (el) => el.getBoundingClientRect().right <= innerWidth,
              ),
          ),
        );
        if (chrome && (width === 390 || width === 1440))
          await p.screenshot({ path: "qa/guide-" + width + ".png" });
      }
      if (chrome) {
        await copy.click();
        assert.equal(
          await p.evaluate(() => navigator.clipboard.readText()),
          expected,
        );
      } else {
        await p.evaluate(() =>
          Object.defineProperty(navigator, "clipboard", {
            value: undefined,
            configurable: true,
          }),
        );
        await copy.click();
        await p.locator(".guide-url").waitFor();
        assert.equal(await p.locator(".guide-url").textContent(), expected);
      }
      for (const [label, file] of [
        ["전체 자료 다운로드", "roots-ai-" + version + ".zip"],
        ["통합 TXT 파일", "llms-full.txt"],
      ]) {
        const [d] = await Promise.all([
          p.waitForEvent("download"),
          p.getByRole("link", { name: label }).click(),
        ]);
        assert.equal(d.suggestedFilename(), file);
        const data = readFileSync(await d.path());
        assert.deepEqual(data, read(file));
        if (file.endsWith(".zip")) {
          const zip = unzipSync(data);
          for (const name of [
            "llms-full.txt",
            "llms.txt",
            "registry.json",
            "tokens.json",
            "policy.json",
            "AGENTS.md",
            "DESIGN.md",
            "HANDOFF.md",
            "WEB-COVERAGE.md",
          ])
            assert.deepEqual(Buffer.from(zip[name]), read(name));
        }
      }
      assert.deepEqual(errors, []);
      console.log(
        base,
        engine.name(),
        "guide · widths 320 / 390 / 768 / 1440 · links, downloads and examples OK",
      );
    } finally {
      await b.close();
    }
  }
} finally {
  await server?.close();
}
