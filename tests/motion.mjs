import { chromium } from "playwright";
import { preview } from "vite";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { motion } from "../scripts/tokens.mjs";
const server = await preview({
  preview: { port: 0, host: "127.0.0.1", open: false },
});
const base = "http://127.0.0.1:" + server.httpServer.address().port + "/#/";
const b = await chromium.launch();
const results = [];
const errors = [];
try {
  for (const width of [390, 1440]) {
    const p = await b.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "no-preference",
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(10000);
    const goto = async (name) => {
      await p.goto(base + name);
      await p.waitForFunction(
        (name) => document.querySelector("h1")?.textContent === name,
        name,
      );
    };
    const settle = async () =>
      p.evaluate(async () => {
        await Promise.all(
          document
            .getAnimations()
            .filter((a) => a.effect.getTiming().iterations !== Infinity)
            .map((a) => a.finished.catch(() => {})),
        );
      });
    await goto("Button");
    await p.evaluate(() => document.fonts.ready);
    const btn = p.locator(".instance button");
    await settle();
    assert.equal(await p.locator(".controls select.roots-text").count(), 4);
    assert.equal(await p.locator(".controls input.roots-text").count(), 1);
    assert.equal(await p.locator(".tools button.roots-btn").count(), 2);
    const handle = await btn.elementHandle();
    await p.selectOption("#ctl-size", "small");
    const size = await handle.evaluate((e) => {
      const a = e
        .getAnimations()
        .find((a) => a.transitionProperty === "min-height");
      if (!a) return null;
      a.pause();
      a.currentTime = 100;
      const timing = a.effect.getTiming();
      const progress = a.effect.getComputedTiming().progress;
      a.play();
      return { duration: timing.duration, easing: timing.easing, progress };
    });
    assert.ok(
      size &&
        size.duration === motion.layout.duration &&
        size.easing === motion.layout.easing &&
        size.progress > 100 / size.duration,
    );
    await settle();
    assert.equal(
      await handle.evaluate((e) => e.isConnected && e.offsetHeight),
      32,
    );
    await p.selectOption("#ctl-variant", "outline");
    assert.ok(
      await btn.evaluate((e) =>
        e.getAnimations().some((a) => a.effect.getTiming().duration === 160),
      ),
    );
    await settle();
    const w = await btn.evaluate((e) => e.offsetWidth);
    await p.check("#ctl-block", { force: true });
    assert.ok(
      await btn.evaluate((e) =>
        e.getAnimations().some((a) => a.effect.getKeyframes()[0].width),
      ),
    );
    await settle();
    assert.ok((await btn.evaluate((e) => e.offsetWidth)) > w);
    await p.uncheck("#ctl-block", { force: true });
    await p.check("#ctl-block", { force: true });
    await p.uncheck("#ctl-block", { force: true });
    await settle();
    assert.equal(await btn.evaluate((e) => e.offsetWidth), w);
    await goto("TextField");
    await p.locator(".instance input").fill("옵션을 바꿔도 유지");
    await p.check("#ctl-invalid", { force: true });
    assert.equal(
      await p.locator(".instance input").inputValue(),
      "옵션을 바꿔도 유지",
    );
    await goto("Switch");
    await p.uncheck("#ctl-defaultChecked", { force: true });
    assert.equal(await p.locator(".instance input").isChecked(), false);
    assert.ok(
      await p
        .locator(".instance")
        .evaluate((e) =>
          e
            .getAnimations({ subtree: true })
            .some((a) => a.transitionProperty === "transform"),
        ),
    );
    await p.locator(".instance input").check();
    assert.equal(await p.isChecked("#ctl-defaultChecked"), true);
    await goto("Stack");
    await p.selectOption("#ctl-direction", "column");
    assert.ok(
      await p
        .locator(".instance")
        .evaluate((e) =>
          e
            .getAnimations({ subtree: true })
            .some((a) => a.effect.getKeyframes()[0].translate),
        ),
    );
    await settle();
    for (const [name, selector, prop] of [
      ["ActionArea", "#ctl-vertical", "translate"],
      ["Chip", ".instance button", "width"],
      ["Accordion", ".instance button", "gridTemplateRows"],
    ]) {
      await goto(name);
      await p.locator(selector).click({ force: true });
      assert.ok(
        await p
          .locator(".instance")
          .evaluate(
            (e, prop) =>
              e
                .getAnimations({ subtree: true })
                .some((a) => prop in a.effect.getKeyframes()[0]),
            prop,
          ),
        name,
      );
      await settle();
    }
    await goto("Progress");
    await p.locator("#ctl-value").focus();
    await p.keyboard.press("Home");
    assert.equal(
      await p.locator(".instance svg").getAttribute("aria-valuenow"),
      "0",
    );
    assert.ok(
      await p
        .locator(".instance rect")
        .evaluate((e) =>
          e.getAnimations().some((a) => a.transitionProperty === "width"),
        ),
    );
    await p.goto(base + "foundation/motion");
    await p.locator(".motion-demo button").click();
    await settle();
    assert.ok(
      await p
        .locator(".motion-demo button")
        .evaluate((e) => e.dataset.block === "true"),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await goto("Button");
    await p.selectOption("#ctl-size", "xlarge");
    await p.check("#ctl-block", { force: true });
    assert.equal(
      await btn.evaluate((e) => e.getAnimations({ subtree: true }).length),
      0,
    );
    assert.equal(await btn.evaluate((e) => e.offsetHeight), 56);
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.check("#ctl-loading", { force: true });
    await p.waitForSelector(".roots-spin");
    await goto("Switch");
    await settle();
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    results.push({
      width,
      size,
      expandedComponents: ["ActionArea", "Chip", "Accordion"],
      statePreserved: true,
      reversal: true,
      reducedMotion: true,
      cleanExit: true,
    });
    await p.close();
  }
  assert.deepEqual(errors, []);
  writeFileSync("qa/motion.json", JSON.stringify(results, null, 2));
  console.log(results);
} finally {
  await b.close();
  server.httpServer.close();
}
