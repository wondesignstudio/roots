import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
import { preview } from "vite";
import { mkdirSync } from "node:fs";
const server = process.env.GUIDE_URL
  ? null
  : await preview({ preview: { port: 0, host: "127.0.0.1", open: false } });
const base =
  process.env.GUIDE_URL ||
  "http://127.0.0.1:" + server.httpServer.address().port + "/";
mkdirSync("qa", { recursive: true });
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
      const p = await browser.newPage({ reducedMotion: "reduce" });
      for (const name of [
        "SearchField",
        "FormField",
        "TextField",
        "TextArea",
        "Select",
        "PasswordField",
        "Autocomplete",
        "DatePicker",
        "TimePicker",
        "DateRangePicker",
        "TagInput",
        "FileUpload",
        "FilePicker",
      ]) {
        await p.goto(base + "#/" + name);
        await p.waitForFunction(
          (n) => document.querySelector("h1")?.textContent === n,
          name,
        );
        const file = name.startsWith("File");
        const field = p
          .locator(
            file
              ? ".instance :is(.roots-drop,.roots-files label)"
              : ".instance .roots-text",
          )
          .first();
        await field.waitFor({ timeout: 5000 });
        const style = () =>
          field.evaluate((el) => {
            const css = getComputedStyle(el);
            const ref = (key) => {
              const token = css.getPropertyValue("--roots-" + key).trim();
              return (
                "rgb(" +
                token
                  .slice(1)
                  .match(/../g)
                  .map((b) => parseInt(b, 16))
                  .join(", ") +
                ")"
              );
            };
            return {
              outline: css.outlineColor,
              width: css.outlineWidth,
              line: ref("line"),
              ink: ref("ink"),
              danger: ref("danger"),
              action: ref("action"),
              border: css.borderColor,
              shadow: css.boxShadow,
            };
          });
        for (const mode of ["light", "dark"]) {
          await p.evaluate(
            (m) => (document.documentElement.dataset.rootsTheme = m),
            mode,
          );
          await field.evaluate((e) => e.blur());
          const s = await style();
          assert(
            file
              ? s.border === s.line
              : s.shadow.includes(s.line) && s.shadow.includes("1px"),
            name + " " + JSON.stringify(s),
          );
          if (!file) {
            await field.focus();
            const active = await style();
            assert.equal(active.width, "2px");
            assert.equal(active.outline, active.action);
            await field.evaluate((e) => e.blur());
          }
        }
        await p.evaluate(
          () => (document.documentElement.dataset.rootsTheme = "light"),
        );
        if (["SearchField", "FormField"].includes(name)) {
          for (const width of [320, 360, 1440]) {
            await p.setViewportSize({ width, height: 900 });
            await p.evaluate(() => document.fonts.ready);
            assert(
              await p.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth,
              ),
            );
            if (engine === chromium)
              await p
                .locator(".instance")
                .screenshot({ path: "qa/" + name + "-" + width + ".png" });
          }
          if (engine === chromium) {
            await p.emulateMedia({ contrast: "more" });
            const high = await style();
            assert(high.shadow.includes(high.ink));
            await p.emulateMedia({ contrast: "no-preference" });
          }
          if (name === "FormField") {
            await p.selectOption("#ctl-error", { index: 1 });
            const invalid = await style();
            assert(
              invalid.shadow.includes(invalid.danger) &&
                invalid.shadow.includes("2px"),
            );
            await field.focus();
            assert.equal((await style()).width, "2px");
          }
        }
      }
      console.log(
        engine.name(),
        "13 controls, light/dark, search, form, focus and error OK",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
