import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const read = (name) =>
  JSON.parse(readFileSync("public/" + name + ".json", "utf8"));
const { components } = read("registry"),
  tokens = read("tokens");
const scales = Object.fromEntries(
  ["font", "weight", "height", "radius", "space"].map((key) => [
    key,
    Object.keys(tokens[key]).map(Number),
  ]),
);
const pages = {
  components: "Components",
  guide: "AI Guide",
  start: "시작하기",
  foundation: "Foundations",
  ...Object.fromEntries(components.map((c) => [c.name, c.name])),
};
const server = await preview({
  preview: { port: 0, host: "127.0.0.1", open: false },
});
const base = "http://127.0.0.1:" + server.httpServer.address().port + "/#/";
const apple = process.argv.includes("--webkit");
const browser = await (apple ? webkit : chromium).launch();
const errors = new Set(),
  sizes = [
    [320, 568],
    [360, 800],
    [375, 667],
    [390, 844],
    [412, 915],
    [568, 320],
    [844, 390],
    [768, 1024],
  ];
let count = 0;
try {
  const p = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    permissions: apple ? [] : ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(5000);
  p.on("console", (m) => {
    if (["warning", "error"].includes(m.type()))
      errors.add(m.text().slice(0, 240));
  });
  p.on("pageerror", (e) => errors.add(e.message));
  await p.goto(base + "components");
  await p.waitForSelector(".gallery");
  await p.evaluate(() => document.fonts.ready);
  const cdp = apple ? null : await p.context().newCDPSession(p);
  for (const [width, height] of sizes) {
    console.log("Touch", width, height);
    await p.setViewportSize({ width, height });
    // Reset WebKit's per-document history quota between viewport passes.
    if (apple) {
      await p.reload();
      await p.waitForSelector("h1");
      await p.evaluate(() => document.fonts.ready);
    }
    for (const [key, heading] of Object.entries(pages)) {
      await p.evaluate((key) => {
        history.replaceState(null, "", "#/" + key);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }, key);
      await p.waitForFunction(
        (title) => document.querySelector("h1")?.textContent === title,
        heading,
      );
      const violations = await p.evaluate((s) => {
        const errors = [];
        if (
          document.querySelector("vite-error-overlay") ||
          document.documentElement.scrollWidth > innerWidth
        )
          errors.push("page");
        for (const e of document.querySelectorAll(
          "body *:not(svg,svg *,script)",
        )) {
          if (!e.getClientRects().length) continue;
          const style = getComputedStyle(e),
            describe = e.tagName + "." + e.className;
          if (
            e.clientWidth &&
            e.scrollWidth > e.clientWidth + 2 &&
            !e.matches(".sample,.sample *,input[type=range]")
          )
            errors.push("overflow " + describe);
          if (
            e.matches("input.roots-text,select,textarea") &&
            !e.closest(".sample") &&
            parseFloat(style.fontSize) < 16
          )
            errors.push("small field " + describe);
          if (
            [...e.childNodes].some(
              (n) => n.nodeType === 3 && n.textContent.trim(),
            )
          ) {
            for (const [prop, group] of [
              ["fontSize", "font"],
              ["lineHeight", "height"],
              ["fontWeight", "weight"],
            ])
              if (!s[group].includes(parseFloat(style[prop])))
                errors.push(describe + " " + prop + " " + style[prop]);
          }
          for (const corner of [
            "TopLeft",
            "TopRight",
            "BottomLeft",
            "BottomRight",
          ]) {
            const val = style["border" + corner + "Radius"];
            if (!s.radius.includes(parseFloat(val)))
              errors.push(describe + " radius " + val);
          }
          for (const prop of [
            "paddingLeft",
            "paddingRight",
            "paddingTop",
            "paddingBottom",
            "rowGap",
            "columnGap",
          ]) {
            const val = style[prop];
            if (val.endsWith("px") && !s.space.includes(parseFloat(val)))
              errors.push(describe + " " + prop + " " + val);
          }
        }
        return errors;
      }, scales);
      for (const v of violations) errors.add(width + " " + key + " " + v);
      count++;
    }
    await p.goto(base + "Carousel");
    if (!cdp) {
      await p
        .locator(".instance .roots-carousel [aria-label='다음 슬라이드']")
        .tap();
    } else {
      const slide = p.locator(".instance .roots-slides");
      await slide.evaluate((el) => el.scrollIntoView({ block: "center" }));
      const box = await slide.boundingBox();
      const x = Math.round(box.x + box.width / 2),
        y = Math.round(box.y + box.height / 2);
      for (const [type, dx] of [
        ["touchStart", 56],
        ["touchMove", 0],
        ["touchMove", -56],
        ["touchEnd", 0],
      ])
        await cdp.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: type === "touchEnd" ? [] : [{ x: x + dx, y }],
        });
    }
    await p
      .locator(".instance .roots-carousel [role=status]")
      .filter({ hasText: "2 / 3" })
      .waitFor();
    await p.goto(base + "Calendar");
    await p.locator('.instance .roots-days [aria-label^="2026-12-22"]').tap();
    assert.equal(
      await p.locator(".instance .roots-month-note [role=status]").innerText(),
      "2026-12-22",
    );
    await p.goto(base + "DataGrid");
    await p
      .locator('.instance .roots-grid [aria-label="화면 설계 수정"]')
      .tap();
    await p
      .locator(".instance .roots-grid form input")
      .first()
      .fill("모바일 설계");
    await p.locator(".instance .roots-grid form button[type=submit]").tap();
    await p
      .locator('.instance .roots-grid [aria-label="모바일 설계 수정"]')
      .waitFor();
    await p.goto(base + "Thumbnail");
    const thumb = p.locator(".instance .roots-thumb");
    await thumb.waitFor();
    for (const [ratio, value] of [
      ["square", 1],
      ["landscape", 4 / 3],
      ["wide", 16 / 9],
    ]) {
      await p.selectOption("#ctl-ratio", ratio);
      await p.selectOption("#ctl-duration", "02:18");
      const box = await thumb.boundingBox();
      assert.ok(Math.abs(box.width - value * box.height) < 1);
      assert.equal(await thumb.locator("svg[role=img]").count(), 1);
      const badge = await thumb.locator(".roots-play").boundingBox();
      assert.ok(badge.x >= box.x && badge.x + badge.width <= box.x + box.width);
    }
    await p.locator("[data-ui=burger]").tap();
    await p.locator('.drawer a[href="#/foundation"]').tap();
    await p.locator('.chapter-mobile a[href="#/foundation/color"]').tap();
    const palette = p.locator(".spectrum");
    assert.equal(await palette.getByRole("radio").count(), 120);
    const swatch = palette.getByRole("radio", { name: /^teal 600 / });
    await swatch.tap();
    assert.equal(
      await palette.locator(".color-name code").innerText(),
      tokens.palette.teal[600].$value.hex.toUpperCase(),
    );
    await swatch.press("ArrowRight");
    if (!apple) {
      await palette.locator('[data-token="--roots-teal-700"]').tap();
      assert.equal(
        await p.evaluate(() => navigator.clipboard.readText()),
        "var(--roots-teal-700)",
      );
    }
    await p.locator("[data-ui=open-search]").tap();
    await p.locator(".find input").fill("Thumbnail");
    await p.locator('.results a[href="#/Thumbnail"]').tap();
    await thumb.waitFor();
  }
  mkdirSync("qa", { recursive: true });
  writeFileSync(
    apple ? "qa/webkit.json" : "qa/touch.json",
    JSON.stringify({ count, sizes, errors: [...errors] }, null, 2),
  );
  console.log(
    count,
    "touch pages",
    errors.size,
    "issues",
    [...errors].slice(0, 10),
  );
  assert.equal(errors.size, 0);
} finally {
  await browser.close();
  server.httpServer.close();
}
