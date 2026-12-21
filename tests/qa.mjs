import { chromium } from "playwright";
import { preview } from "vite";
import { readFileSync as read, mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { allowSpace } from "../scripts/guard.mjs";
const components = JSON.parse(read("public/registry.json")).components;
const server = await preview({
  preview: { port: 0, host: "127.0.0.1", open: false },
});
const base = "http://127.0.0.1:" + server.httpServer.address().port + "/";
const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: 1440, height: 960 },
  reducedMotion: "reduce",
  permissions: ["clipboard-read", "clipboard-write"],
});
const issues = new Set();
const report = (x) => issues.add(x);
p.on("pageerror", (e) => report(e.message));
p.on("console", (m) => {
  if (m.type() === "error") report(m.text());
});
p.setDefaultTimeout(20000);
mkdirSync("qa", { recursive: true });
let n = 0,
  accessibility = 0;
async function route(key) {
  await p.evaluate((k) => {
    // Bulk checks reuse one page without growing the history or hitting navigation rate limits.
    history.replaceState(null, "", "#/" + k);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }, key);
  await p.waitForFunction(
    (k) => document.querySelector("h1")?.textContent === k,
    {
      components: "Components",
      guide: "AI Guide",
      start: "시작하기",
      foundation: "Foundations",
    }[key] || key,
  );
}
async function check(tag) {
  const found = await p.evaluate((space) => {
    const errors = [];
    if (document.documentElement.scrollWidth > innerWidth)
      errors.push("document overflow");
    for (const el of document.querySelectorAll(
      ".instance *, .controls > *, .caption, .reading, .canvas,.sidenav a, .filters,.tools, .header, .foundations *, .doc-path, .play",
    )) {
      if (!el.clientWidth || el instanceof SVGElement) continue;
      const what = el.className || el.tagName;
      const css = getComputedStyle(el);
      if (
        el.scrollWidth > el.clientWidth + 1 &&
        !["INPUT", "SELECT"].includes(el.tagName)
      )
        errors.push(
          what + " overflow " + el.scrollWidth + "/" + el.clientWidth,
        );
      if (el.scrollHeight > el.clientHeight + 1 && css.overflowY === "hidden")
        errors.push(what + " clipped");
      for (const prop of [
        "paddingTop",
        "paddingRight",
        "paddingBottom",
        "paddingLeft",
        "rowGap",
        "columnGap",
        "marginTop",
        "marginRight",
        "marginBottom",
        "marginLeft",
      ]) {
        const val = css[prop];
        if (
          val.endsWith("px") &&
          !space.includes(parseFloat(val)) &&
          !(
            (prop === "marginLeft" || prop === "marginRight") &&
            !el.closest(".instance")
          )
        )
          errors.push(what + " " + prop + " " + val);
      }
    }
    for (const container of document.querySelectorAll(
      ".control,.bar,.caption,.roots-row,.roots-tabs [role=tablist],.filters,.roots-stack,.roots-flow,.roots-btn,.lineup,.header,.actions,.gallery",
    )) {
      const rects = [...container.children]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width && r.height);
      rects.forEach((r, i) =>
        rects.slice(i + 1).forEach((o) => {
          if (
            Math.min(r.right, o.right) > Math.max(r.left, o.left) + 1 &&
            Math.min(r.bottom, o.bottom) > Math.max(r.top, o.top) + 1
          )
            errors.push("overlap " + container.className);
        }),
      );
    }
    return errors;
  }, allowSpace);
  found.forEach((x) => report(tag + " " + x));
  n++;
}
async function axe(tag) {
  const result = await p.evaluate(async () => {
    const { violations } = await window.axe.run({
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return violations.map(
      (x) =>
        x.id +
        " " +
        x.nodes
          .slice(0, 2)
          .map((y) => y.target.join(" ") + " " + y.failureSummary)
          .join(" "),
    );
  });
  result.forEach((x) => report(tag + " " + x));
  accessibility++;
}
try {
  await p.goto(base);
  await p.waitForSelector("h1");
  assert.match(await p.locator(".logo").innerText(), /Roots/);
  assert.equal(await p.getByLabel("브랜드 색상").count(), 0);
  for (const mode of ["dark", "light"]) {
    const logo = await p.locator(".logo svg").evaluate((mark, m) => {
      const root = document.documentElement,
        previous = root.getAttribute("data-roots-theme");
      root.setAttribute("data-roots-theme", m);
      const result = [
        getComputedStyle(mark).filter,
        getComputedStyle(mark.querySelector("rect")).fill,
        getComputedStyle(mark.querySelector("path")).stroke,
        getComputedStyle(root).color,
        getComputedStyle(root).backgroundColor,
      ];
      if (previous === null) root.removeAttribute("data-roots-theme");
      else root.setAttribute("data-roots-theme", previous);
      return result;
    }, mode);
    assert.deepEqual(logo.slice(0, 3), ["none", logo[3], logo[4]]);
    assert.ok(!logo.includes("rgb(0, 0, 0)"));
  }
  await p.evaluate(() => document.fonts.ready);
  await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const routes = [
    "components",
    "start",
    "guide",
    "foundation",
    ...components.map((i) => i.name),
  ];
  for (const width of [320, 390, 768, 1024, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    for (const key of routes) {
      await route(key);
      await check(width + " " + key);
      if (width === 1440) await axe(key);
      if (
        ["components", "Button", "SettingsPage"].includes(key) &&
        [390, 1440].includes(width)
      )
        await p.screenshot({
          path: "qa/" + width + "-" + key + ".png",
          fullPage: true,
        });
      if (width === 320 && components.some((i) => i.name === key)) {
        for (const tab of ["React", "AI 인계", "디자인"]) {
          await p.getByRole("tab", { name: tab, exact: true }).click();
          await check("320 " + key + " " + tab);
        }
      }
      if (key === "foundation") {
        const findings = await p.evaluate(() => {
          const issues = [];
          const root = getComputedStyle(document.documentElement);
          for (const b of document.querySelectorAll(
            ".foundations [data-token]",
          )) {
            if (!root.getPropertyValue(b.dataset.token).trim())
              issues.push("missing " + b.dataset.token);
          }
          for (const [family, prop] of [
            ["radius", "borderTopLeftRadius"],
            ["space", "width"],
            ["stroke", "height"],
            ["weight", "fontWeight"],
          ]) {
            for (const el of document.querySelectorAll(
              ".foundation-" + family,
            )) {
              if (
                parseInt(getComputedStyle(el)[prop]) !==
                Number(el.dataset.value)
              )
                issues.push(family + " " + el.dataset.value);
            }
          }
          const title = getComputedStyle(document.querySelector("h1"));
          const specimen = getComputedStyle(
            document.querySelector(
              '.foundation-type[data-size="' +
                (innerWidth <= 700 ? 32 : 40) +
                '"]',
            ),
          );
          for (const prop of ["fontSize", "lineHeight", "fontWeight", "color"])
            if (title[prop] !== specimen[prop]) issues.push("title " + prop);
          return issues;
        });
        assert.deepEqual(findings, []);
        assert.equal(await p.locator(".tone-row").count(), 23);
        assert.equal(await p.locator(".foundation-section").count(), 8);
        await p.locator(".space-fields select").first().selectOption("24");
        await p.locator(".space-fields select").last().selectOption("32");
        assert.deepEqual(
          await p
            .locator(".space-box .roots-flow")
            .evaluate((e) => [
              getComputedStyle(e).gap,
              getComputedStyle(e).padding,
            ]),
          ["24px", "32px"],
        );
        if (width === 1440) {
          await p.locator('[data-token="--roots-radius-20"]').click();
          assert.equal(
            await p.evaluate(() => navigator.clipboard.readText()),
            "var(--roots-radius-20)",
          );
        }
      }
      if (key === "Stack") {
        for (const gap of [0, 4, 8, 12, 16, 20, 24, 28, 32]) {
          await p.locator("#ctl-gap").selectOption(String(gap));
          await p.locator("#ctl-padding").selectOption(String(gap));
          assert.deepEqual(
            await p
              .locator(".instance .roots-flow")
              .evaluate((e) => [
                getComputedStyle(e).gap,
                getComputedStyle(e).padding,
              ]),
            [gap + "px", gap + "px"],
          );
          await check(width + " spacing " + gap);
        }
      }
      if (key === "Button") {
        for (const [size, height] of Object.entries({
          small: 32,
          medium: 40,
          xlarge: 56,
          large: 48,
        })) {
          await p.locator("#ctl-size").selectOption(size);
          assert.deepEqual(
            await p
              .locator(".instance button")
              .evaluate((e) => [
                getComputedStyle(e).lineHeight,
                e.offsetHeight,
              ]),
            ["24px", height],
          );
          await check(width + " " + size);
        }
        await p
          .locator("#ctl-children")
          .fill(
            "긴 버튼 이름으로 여러 줄을 확인합니다 Superlongfilename".repeat(4),
          );
        await p.getByText("좁은 화면", { exact: true }).click();
        await check(width + " long");
      }
    }
  }
  await route("components");
  await p.getByRole("button", { name: "목록 보기" }).click();
  await check("list");
  await p.locator(".filters button").nth(1).click();
  assert.equal(
    await p.locator(".gallery article").count(),
    components.filter((i) => i.layer === "Atoms").length,
  );
  await p.locator(".filters button").first().click();
  await p.getByRole("button", { name: "그리드 보기" }).click();
  await p.keyboard.press("Control+k");
  const search = p.getByPlaceholder("컴포넌트 이름이나 기능 검색");
  await p.waitForFunction(
    () =>
      document.activeElement?.getAttribute("placeholder") ===
      "컴포넌트 이름이나 기능 검색",
  );
  await search.fill("not-found-abcd");
  await p.getByText(/검색 결과가 없어요/).waitFor();
  await search.fill("버튼");
  await search.press("Enter");
  await p.locator("#ctl-variant").selectOption("soft");
  await p.getByText("React", { exact: true }).click();
  assert.match(await p.locator("pre").innerText(), /variant=\{"soft"\}/);
  await p.locator(".code button").click();
  assert.match(await p.evaluate(() => navigator.clipboard.readText()), /soft/);
  await route("Tabs");
  await p.locator(".instance").getByRole("tab").first().focus();
  await p.keyboard.press("ArrowRight");
  assert.equal(
    await p
      .locator(".instance")
      .getByRole("tab")
      .nth(1)
      .getAttribute("aria-selected"),
    "true",
  );
  await route("Switch");
  const sw = p.locator(".instance input");
  await sw.focus();
  await p.keyboard.press("Space");
  assert.equal(await sw.isChecked(), false);
  await route("SettingsPage");
  await p.locator("#mock-fail").check({ force: true });
  await p.locator(".instance button").click();
  await p.locator(".instance [role=alert]").waitFor();
  await p.locator("#mock-fail").uncheck({ force: true });
  await p.locator(".instance button").click();
  await p.locator(".instance [role=status]").waitFor();
  await p.setViewportSize({ width: 390, height: 844 });
  for (const key of routes) {
    await route(key);
    await check("mobile " + key);
    await axe("mobile " + key);
  }
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.getByLabel("다크 모드").click();
  for (const key of routes) {
    await route(key);
    await check("dark " + key);
    await axe("dark " + key);
    if (key === "components")
      await p.screenshot({ path: "qa/1440-dark.png", fullPage: true });
  }
  await p.setViewportSize({ width: 640, height: 480 });
  await p.evaluate(() => (document.body.style.zoom = "200%"));
  for (const key of routes) {
    await route(key);
    await check("200% " + key);
  }
} catch (error) {
  report(p.url() + " " + error.message);
  throw error;
} finally {
  const result = { layouts: n, accessibility, issues: [...issues] };
  writeFileSync("qa/report.json", JSON.stringify(result, null, 2));
  console.log(
    n,
    "layout checks",
    accessibility,
    "axe checks",
    issues.size,
    "issues",
    result.issues.slice(0, 12),
  );
  await b.close();
  server.httpServer.close();
}
assert.equal(issues.size, 0);
