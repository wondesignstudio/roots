import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";
const components = JSON.parse(readFileSync("public/registry.json")).components;
for (const item of components) {
  const { parts, states, gap, layout } = item.design;
  assert.ok(
    parts.length >= 2 &&
      states.length >= 2 &&
      readFileSync("public/components/" + item.name + ".md", "utf8").includes(
        gap,
      ),
    item.name,
  );
  assert.ok(
    layout ||
      Object.values(item.controls).some(
        (v) => Array.isArray(v) || typeof v === "boolean",
      ),
    item.name,
  );
}
const server = await preview({
  preview: { host: "127.0.0.1", port: 0, open: false },
});
const base = "http://127.0.0.1:" + server.httpServer.address().port + "/#/";
const browser = await chromium.launch();
const errors = [];
try {
  for (const width of [320, 360, 1440]) {
    const p = await browser.newPage({
      viewport: { width, height: 840 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(5000);
    p.on("pageerror", (err) => errors.push(err.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.goto(base + "Checkbox/interaction");
    const rail = p.locator(".guide-rail");
    await rail.waitFor();
    await p.evaluate(() => document.fonts.ready);
    const check = async (id) => {
      await p.waitForFunction(
        (s) =>
          document.activeElement?.id === s &&
          document
            .querySelector(".guide-rail [aria-current]")
            ?.getAttribute("href")
            .endsWith("/" + s),
        id,
      );
      const box = await p.locator("#" + id).boundingBox();
      const menu = await rail.boundingBox();
      const active =
        width > 1160
          ? await rail.locator("[aria-current]").boundingBox()
          : await rail.locator("select").boundingBox();
      assert.ok(
        box.y >= 120 &&
          box.y < 800 &&
          active.x >= menu.x - 1 &&
          active.x + active.width <= menu.x + menu.width + 1,
        JSON.stringify({ width, id, box, active, menu }),
      );
      if (width < 1160)
        assert.ok(menu.height <= 56 && box.y >= menu.y + menu.height);
    };
    assert.deepEqual(await rail.locator("nav a").allTextContents(), [
      "Anatomy",
      "Variants",
      "States",
      "Clickable area",
      "Hierarchy",
      "Gap",
      "How to use",
      "Customize",
    ]);
    await check("interaction");
    for (const id of [
      "anatomy",
      "states",
      "customize",
      "example-usage",
      "hierarchy",
      "gap",
    ]) {
      if (width <= 1160) await rail.locator("select").selectOption(id);
      else await rail.locator('a[href$="/' + id + '"]').click();
      await check(id);
    }
    await p.reload();
    await check("gap");
    await p.evaluate(() => scrollTo(0, 0));
    await rail
      .locator('a[href$="/anatomy"][aria-current]')
      .waitFor({ state: "attached" });
    assert.equal(await p.locator(".state-grid td").count(), 12);
    await p.locator('[name="ctl-indeterminate"]').last().check();
    assert.ok(
      await p.locator(".instance input").evaluate((e) => e.indeterminate),
    );
    assert.equal(
      await p
        .locator(".instance input + span svg")
        .evaluate((e) => getComputedStyle(e).opacity),
      "1",
    );
    await p.locator(".instance input").click();
    assert.ok(
      await p.locator(".instance input").evaluate((e) => !e.indeterminate),
    );
    await p.goto(base + "Radio/states");
    const radio = p.locator('.instance input[type="radio"]').first();
    await radio.waitFor({ state: "attached" });
    const paint = await radio.evaluate((el) => {
      const input = el.cloneNode();
      input.name = "isolated-empty-radio";
      input.checked = false;
      const mark = el.nextElementSibling.cloneNode(true);
      const label = document.createElement("label");
      label.className = "roots-choice";
      label.append(input, mark);
      document.body.append(label);
      const empty = getComputedStyle(mark).boxShadow;
      input.checked = true;
      const filled = getComputedStyle(mark).boxShadow;
      label.remove();
      return [empty, filled];
    });
    assert.match(paint[0], /inset/);
    assert.equal(paint[1], "none");
    for (const [name, outer, inset] of [
      ["Card", 24, 16],
      ["ListCard", 20, 12],
    ]) {
      await p.goto(base + name + "/radius");
      const card = p.locator(".instance .roots-card");
      await card.waitFor();
      const dims = await card.evaluate((el) => {
        const img = el.querySelector(".roots-thumb");
        return [
          getComputedStyle(el).borderRadius,
          getComputedStyle(el).paddingLeft,
          getComputedStyle(img).borderRadius,
          getComputedStyle(img, "::after").borderRadius,
        ];
      });
      assert.deepEqual(dims, [
        outer + "px",
        inset + "px",
        outer - inset + "px",
        outer - inset + "px",
      ]);
    }
    await p.goto(base + "Thumbnail");
    assert.equal(
      await p
        .locator(".instance .roots-thumb")
        .evaluate((n) => getComputedStyle(n).borderRadius),
      "12px",
    );
    await p.goto(base + "foundation/radius");
    await p.locator(".corner-select button").last().click();
    await p
      .locator(".corner-demo")
      .getByText("안쪽 반경", { exact: false })
      .first()
      .waitFor();
    await p.goto(base + "Notice");
    const ui = p.locator(".instance");
    await ui.getByRole("button", { name: "변경 내용 보기" }).click();
    await ui.getByRole("button", { name: "안내 닫기" }).click();
    await ui.getByRole("button", { name: "안내 다시 보기" }).click();
    await ui.getByRole("status").waitFor();
    for (const mode of ["light", "dark"]) {
      if (mode === "dark")
        await p.getByRole("button", { name: "다크 모드" }).click();
      const colors = await p
        .locator(".status-examples .roots-notice")
        .evaluateAll((nodes) =>
          nodes.map((el) => {
            const cs = getComputedStyle(el);
            return [
              cs.color,
              cs.backgroundColor,
              cs.boxShadow,
              el.scrollWidth <= el.clientWidth + 1,
            ];
          }),
        );
      for (const col of [0, 1, 2])
        assert.equal(new Set(colors.map((row) => row[col])).size, 4);
      assert.ok(colors.every((row) => row[3]));
    }
    await p.locator("#ctl-tone").selectOption("danger");
    await ui.getByRole("alert").waitFor();
    await p
      .locator("#ctl-actionLabel")
      .fill("아주긴글자가들어간상황을확인합니다".repeat(3));
    assert.ok(await ui.evaluate((el) => el.clientWidth >= el.scrollWidth - 1));
    await p.close();
  }
  assert.deepEqual(errors, []);
  console.log(
    components.length,
    "design guides · deep links, focus, responsive rails and Notice passed",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
