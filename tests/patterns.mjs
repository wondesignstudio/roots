import { chromium } from "playwright";
import { preview } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const groups = read("scripts/montage.json"),
  { components } = read("public/registry.json");
assert.equal(Object.values(groups).flat().length, 54);
assert.equal(
  new Set(components.map((i) => i.reference).filter(Boolean)).size,
  54,
);
assert.equal(new Set(components.map((i) => i.name)).size, 81);
const server = await preview({
  preview: { port: 0, host: "127.0.0.1", open: false },
});
const base = "http://127.0.0.1:" + server.httpServer.address().port + "/#/";
const b = await chromium.launch();
let sampleChecks = 0;
const errors = [],
  audits = [],
  results = [];
mkdirSync("qa", { recursive: true });
try {
  for (const width of [320, 1440]) {
    const p = await b.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const goto = async (name, title = name) => {
      await p.goto(base + name);
      await p.waitForFunction(
        (t) => document.querySelector("h1")?.textContent === t,
        title,
      );
      results.push({ width, name });
    };
    const ui = p.locator(".instance"),
      btn = ui.locator("button").first(),
      field = ui.locator("input").first();
    const focus = async (loc) =>
      assert.ok(
        await loc.evaluate((n) => document.activeElement === n),
        p.url() + " focus",
      );
    const check = async (loc) => {
      await loc.waitFor({ state: "visible" });
      await loc.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      const r = await loc.boundingBox();
      assert.ok(
        r.x >= -1 &&
          r.x + r.width <= width + 1 &&
          r.y >= -1 &&
          r.y + r.height <= 901,
        p.url() + " " + JSON.stringify(r),
      );
      const violations = await p.evaluate(async () =>
        (
          await window.axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          })
        ).violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      );
      audits.push({ width, url: p.url(), violations });
      if (violations.length) errors.push([width, p.url(), violations]);
    };
    await goto("components", "Components");
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    await p.keyboard.press("Tab");
    await focus(p.locator("#root > .roots-skip"));
    await p.keyboard.press("Enter");
    await focus(p.locator("main"));
    assert.equal(p.url(), base + "components");

    if (width === 1440) {
      for (const view of ["목록 보기", "그리드 보기"]) {
        await p.getByLabel(view).click();
        for (const w of [
          320, 361, 390, 480, 601, 700, 701, 768, 961, 1024, 1160, 1161, 1180,
          1280, 1341, 1440, 1920,
        ]) {
          await p.setViewportSize({ width: w, height: 900 });
          const sampleAudit = await p.evaluate(() => {
            const samples = [
              ...document.querySelectorAll(".gallery article .sample"),
            ];
            const clipped = [];
            for (const box of samples) {
              const b = box.getBoundingClientRect();
              if (!b.width || !b.height) clipped.push(box.className + " empty");
              for (const e of box.querySelectorAll("div > *")) {
                if (e.closest("[hidden]")) continue;
                const collapsed = e.closest(
                  ".roots-accordion > div[aria-hidden=true]",
                );
                if (collapsed && collapsed.getBoundingClientRect().height === 0)
                  continue;
                const r = e.getBoundingClientRect();
                if (!r.width || !r.height) continue;
                if (
                  r.left < b.left - 1 ||
                  r.top < b.top - 1 ||
                  r.right > b.right + 1 ||
                  r.bottom > b.bottom + 1
                ) {
                  clipped.push(box.className + " " + e.tagName);
                  break;
                }
              }
            }
            return { count: samples.length, clipped };
          });
          assert.equal(sampleAudit.count, components.length);
          assert.deepEqual(
            sampleAudit.clipped,
            [],
            view + " " + w + "px " + sampleAudit.clipped.join(", "),
          );
          sampleChecks += sampleAudit.count;
        }
        await p.setViewportSize({ width, height: 900 });
      }
    }
    for (const [category, names] of Object.entries(groups)) {
      await p.getByLabel("기능별 필터").selectOption(category);
      const actual = await p.locator(".gallery article h2 a").allTextContents();
      const expected = names.map(
        (n) =>
          components.find((i) => i.reference === n && i.category === category)
            ?.name,
      );
      assert.deepEqual(actual.sort(), expected.sort());
    }
    if (width === 1440) {
      await p.locator("aside .all").click();
      assert.equal(
        await p.locator(".gallery article").count(),
        components.length,
      );
      await p.locator("aside .roots-segments label").last().click();
      assert.equal(await p.locator("aside .sidenav section").count(), 5);
    }
    await p.keyboard.press("Control+k");
    await p.locator(".find input").fill("Content badge");
    assert.equal(await p.locator("#res0 span").textContent(), "Badge");
    await p.keyboard.press("Enter");
    await p.waitForURL(base + "Badge");
    for (const [alias, title] of Object.entries({
      Tab: "Tabs",
      ProgressIndicator: "Progress",
      SectionMessage: "Notice",
      FormControl: "FormField",
      ContentBadge: "Badge",
    }))
      await goto(alias, title);
    await goto("SkipLink");
    await ui.getByRole("link").click();
    await focus(p.locator("#example-usage"));
    assert.equal(p.url(), base + "SkipLink");
    await goto("Link");
    const link = ui.getByRole("link");
    await p.check("#ctl-newTab", { force: true });
    assert.equal(await link.getAttribute("target"), "_blank");
    assert.match(await link.getAttribute("rel"), /noopener/);
    await p.uncheck("#ctl-newTab", { force: true });
    await link.click();
    await p.waitForURL(base + "foundation/color");
    await goto("CheckboxGroup");
    await ui.getByLabel("문자").press("Space");
    assert.deepEqual(
      await ui
        .locator("input:checked")
        .evaluateAll((nodes) => nodes.map((el) => el.value)),
      ["이메일", "문자"],
    );
    await p.check("#ctl-vertical", { force: true });
    await p.check("#ctl-disabled", { force: true });
    assert.equal(await ui.locator("input:disabled").count(), 3);
    await p.getByRole("tab", { name: "React", exact: true }).click();
    assert.match(await p.locator(".code pre").innerText(), /이메일","문자/);
    await goto("DateRangePicker");
    const start = ui.getByLabel("시작일"),
      end = ui.getByLabel("종료일");
    await start.fill("2026-12-30");
    await ui.getByRole("alert").waitFor();
    assert.equal(await end.inputValue(), "2026-12-21");
    assert.equal(await end.evaluate((el) => el.validity.rangeUnderflow), true);
    await end.fill("2026-12-30");
    assert.equal(await ui.getByRole("alert").count(), 0);
    await p.check("#ctl-required", { force: true });
    await start.fill("");
    assert.equal(await start.evaluate((el) => el.validity.valueMissing), true);
    await goto("Thumbnail");
    assert.equal(await ui.getByRole("img", { name: "이미지 없음" }).count(), 1);
    await p.fill("#ctl-alt", "");
    assert.equal(await ui.getByRole("img").count(), 0);
    assert.equal(await ui.locator(".roots-thumb-icon").count(), 1);
    const action = (name) => ui.getByRole("button", { name, exact: true });
    await goto("SideNavigation");
    await action("기본 요소").click();
    assert.equal(await ui.getByRole("link", { name: "버튼" }).count(), 0);
    await p.selectOption("#ctl-current", "#/Switch");
    await ui.locator("a[aria-current=page]").waitFor();
    assert.equal(
      await ui.locator("a[aria-current=page]").innerText(),
      "스위치",
    );
    await goto("WebHeader");
    if (width === 320) await action("메뉴 열기").click();
    await action("콘텐츠").click();
    await ui.getByRole("link", { name: "카드" }).press("Escape");
    await focus(action("콘텐츠"));
    if (width === 320) {
      await p.keyboard.press("Escape");
      await focus(action("메뉴 열기"));
    }
    await goto("InPageNavigation");
    await ui.getByRole("link", { name: "접근성" }).click();
    await focus(p.locator("#example-access"));
    assert.equal(p.url(), base + "InPageNavigation");
    await p.getByRole("tab", { name: "React", exact: true }).click();
    await ui.getByRole("link", { name: "조합 관계" }).click();
    await p.waitForFunction(
      () => document.activeElement?.id === "example-related",
    );
    assert.equal(p.url(), base + "InPageNavigation");
    await goto("VisuallyHidden");
    assert.ok(await action("검색 열기").isVisible());
    assert.equal(
      (await ui.locator(".roots-visually-hidden").boundingBox()).width,
      0,
    );
    await goto("TagInput");
    await field.fill("검토");
    await field.press("Enter");
    await action("검토 삭제").waitFor();
    await field.fill("검토");
    await field.press(",");
    await ui.getByText(/이미 추가/).waitFor();
    await field.fill("");
    await action("검토 삭제").click();
    await focus(field);
    await field.press("Backspace");
    assert.equal(await action("디자인 삭제").count(), 0);
    await field.fill("긴태그".repeat(27));
    await action("태그 추가").click();
    assert.ok(await ui.evaluate((e) => e.scrollWidth <= e.clientWidth + 1));
    await goto("Calendar");
    await ui.getByRole("button", { name: /2026-12-21/ }).press("ArrowRight");
    await p.waitForFunction(() =>
      document.activeElement
        ?.getAttribute("aria-label")
        ?.includes("2026-12-22"),
    );
    await p.keyboard.press("Enter");
    await ui.getByRole("button", { name: /2026-12-25/ }).press("Enter");
    assert.equal(await ui.getByRole("status").innerText(), "2026-12-22");
    await action("다음 달").click();
    await ui.getByText("2027년 1월").waitFor();
    await action("이전 달").click();
    await ui.getByRole("button", { name: /2026-12-31/ }).press("ArrowRight");
    await ui.getByRole("button", { name: /2027-01-01/ }).waitFor();
    await goto("Carousel");
    await action("이전 슬라이드").click();
    assert.equal(await ui.getByRole("status").innerText(), "3 / 3");
    await p.keyboard.press("Home");
    assert.equal(await ui.getByRole("status").innerText(), "1 / 3");
    await goto("CoachMark");
    await action("다음").click();
    assert.equal(await ui.locator("[aria-current=step]").innerText(), "필터");
    await action("이전").click();
    await action("다음").press("Escape");
    await action("안내 시작").waitFor();
    await p.waitForFunction(
      () => document.activeElement.textContent === "안내 시작",
    );
    await action("안내 시작").click();
    await action("다음").click();
    await action("다음").click();
    await action("완료").click();
    await action("안내 시작").waitFor();
    await goto("DataGrid");
    await ui.getByRole("checkbox", { name: "화면 설계 선택" }).check();
    await action("진행률 정렬").click();
    assert.equal(
      await ui
        .locator("tbody tr")
        .first()
        .locator("[data-label=진행률]")
        .innerText(),
      "20%",
    );
    await action("다음 페이지").click();
    assert.ok(
      await ui.getByRole("checkbox", { name: "화면 설계 선택" }).isChecked(),
    );
    await action("화면 설계 수정").click();
    await ui.getByRole("textbox", { name: "작업" }).fill("설계 수정");
    await action("저장").click();
    await action("설계 수정 수정").waitFor();
    await action("설계 수정 수정").click();
    await ui.getByRole("textbox", { name: "작업" }).press("Escape");
    await action("설계 수정 수정").waitFor();
    await ui.getByRole("checkbox", { name: "현재 페이지 전체 선택" }).check();
    await ui.getByText("5건 · 2건 선택").waitFor();
    await goto("FileUpload");
    await field.setInputFiles({
      name: "문서".repeat(48) + ".txt",
      mimeType: "text/plain",
      buffer: Buffer.from("demo"),
    });
    await action("전송").click();
    await action("취소").click();
    await ui.getByText(/취소됨/).waitFor();
    await p.check("#mock-fail", { force: true });
    await action("재시도").click();
    await ui.getByText(/실패 ·/).waitFor();
    const retry = await action("재시도").evaluate((button) => {
      const label = button.querySelector("span:not([data-slot])");
      const style = getComputedStyle(button);
      const text = getComputedStyle(label);
      return [text.color, text.lineHeight, style.color, style.lineHeight];
    });
    assert.deepEqual(
      retry.slice(0, 2),
      retry.slice(2),
      "FileUpload retry must inherit Button color and line height",
    );
    await p.uncheck("#mock-fail", { force: true });
    await action("재시도").click();
    await ui.getByText("완료 · 100%").waitFor();
    assert.ok(await ui.evaluate((e) => e.scrollWidth <= e.clientWidth + 1));
    await ui.getByRole("button", { name: /목록에서 제거/ }).click();
    await focus(field);
    await goto("Breadcrumb");
    assert.equal(
      await ui.locator('[aria-current="page"]').textContent(),
      "버튼",
    );
    await ui.getByRole("link", { name: "시작하기" }).click();
    await p.waitForURL(base + "start");
    await goto("Divider");
    assert.equal(await ui.getByRole("separator").count(), 1);
    await p.check("#ctl-decorative", { force: true });
    assert.equal(await ui.getByRole("separator").count(), 0);
    await goto("RadioGroup");
    await ui.locator("input:checked").press("ArrowRight");
    assert.ok(await ui.getByLabel("매월").isChecked());
    await p.check("#ctl-vertical", { force: true });
    assert.ok(await ui.getByLabel("매월").isChecked());
    await goto("PasswordField");
    await field.fill("test-value");
    await btn.click();
    assert.equal(await field.getAttribute("type"), "text");
    await p.keyboard.press("Escape");
    assert.equal(await field.getAttribute("type"), "password");
    await btn.click();
    await p.locator("#ctl-placeholder").focus();
    assert.equal(await field.getAttribute("type"), "password");
    assert.equal(await field.inputValue(), "test-value");
    await goto("FilePicker");
    await p.check("#ctl-multiple", { force: true });
    await field.setInputFiles(
      ["자료.txt", "long-name-".repeat(12) + ".txt"].map((name) => ({
        name,
        mimeType: "text/plain",
        buffer: Buffer.from("sample"),
      })),
    );
    assert.match(
      await ui.getByRole("status").textContent(),
      /자료.txt, long-name-/,
    );
    assert.ok(await ui.evaluate((e) => e.scrollWidth <= e.clientWidth));
    await ui.getByRole("button", { name: "파일 선택 취소" }).click();
    assert.equal(await field.evaluate((e) => e.files.length), 0);
    await focus(field);
    await goto("AvatarGroup");
    await p.locator(".tools button").first().click();
    await p.selectOption("#ctl-limit", "5");
    assert.ok(
      await ui
        .locator(".roots-people")
        .evaluate(
          (e) => new Set([...e.children].map((x) => x.offsetTop)).size === 1,
        ),
    );
    await goto("Accordion");
    const body = ui.locator(".roots-accordion > div");
    assert.equal((await body.boundingBox()).height, 0);
    await btn.press("Space");
    assert.equal(await btn.getAttribute("aria-expanded"), "true");
    assert.ok(
      await body.evaluate(
        (el) =>
          el.clientHeight > 0 &&
          el.firstElementChild.scrollHeight <= el.clientHeight + 1,
      ),
    );
    await btn.press("Enter");
    assert.equal((await body.boundingBox()).height, 0);
    for (const name of ["Chip", "FramedStyle"]) {
      await goto(name);
      const old = await btn.getAttribute("aria-pressed");
      await btn.click();
      assert.equal(
        await btn.getAttribute("aria-pressed"),
        String(old === "false"),
      );
    }
    await goto("CheckMark");
    await field.press("Space");
    assert.ok(await field.isChecked());
    await goto("Pagination");
    await ui.getByLabel("다음 페이지").click();
    assert.equal(await ui.locator("[aria-current]").textContent(), "3");
    for (const name of ["PaginationDots", "Category", "BottomNavigation"]) {
      await goto(name);
      const last = ui.locator("button").last();
      await last.click();
      assert.ok(
        await last.getAttribute(
          name === "Category" ? "aria-pressed" : "aria-current",
        ),
      );
    }
    await goto("SegmentedControl");
    await ui.locator("input:checked").press("ArrowRight");
    assert.ok(await ui.locator("input").last().isChecked());
    await goto("Table");
    const sort = ui.locator("th button").nth(1);
    for (const name of ["기획", "개발"]) {
      await sort.click();
      assert.equal(
        await ui
          .locator("tbody tr")
          .first()
          .locator("td")
          .first()
          .textContent(),
        name,
      );
    }
    for (const [name, val] of [
      ["DatePicker", "2026-12-25"],
      ["TimePicker", "12:30"],
    ]) {
      await goto(name);
      await field.fill(val);
      assert.equal(await field.inputValue(), val);
    }
    await goto("TextArea");
    const text = ui.locator("textarea");
    await text.fill("작성한 내용");
    await p.selectOption("#ctl-rows", "5");
    assert.equal(await text.inputValue(), "작성한 내용");
    for (const name of ["Alert", "Popup", "BottomSheet"]) {
      await goto(name);
      const d = ui.locator("section.roots-dialog");
      await check(d);
      assert.equal(await p.locator("dialog[open]").count(), 0);
      assert.equal(await ui.getByRole("button", { name: /열기$/ }).count(), 0);
      assert.ok(await d.evaluate((el) => !el.contains(document.activeElement)));
      await p.fill("#ctl-title", "바뀐 제목");
      await focus(p.locator("#ctl-title"));
      assert.equal(
        await d.locator("strong").first().textContent(),
        "바뀐 제목",
      );
      await p.fill("#ctl-children", "새 설명이 바로 보입니다.");
      assert.ok((await d.textContent()).includes("새 설명이 바로 보입니다."));
      await d.locator(".roots-actions button").last().click();
      assert.ok(await d.isVisible());
      assert.ok(await p.locator(".controls").isVisible());
    }
    await goto("FilterButton");
    await btn.click();
    await check(ui.locator("dialog[open]"));
    await ui.getByText("3곳", { exact: true }).click();
    await ui.locator("dialog .roots-actions button").last().click();
    assert.equal(await btn.locator("b").textContent(), "3");
    await p.locator(".tools button").first().click();
    await p
      .locator("#ctl-label")
      .fill("여행할 지역을 선택하세요. VeryLongWordWithoutAnySpaces123456789");
    assert.ok(
      await btn
        .locator("b")
        .evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
    );
    await goto("Menu");
    assert.equal(await btn.evaluate((e) => e.offsetHeight), 48);
    await btn.press("ArrowDown");
    await check(ui.getByRole("menu"));
    await focus(ui.getByRole("menuitem").first());
    await p.keyboard.press("ArrowDown");
    await focus(ui.getByRole("menuitem").nth(1));
    await p.keyboard.press("Enter");
    await focus(btn);
    await p.getByText("이름순 선택", { exact: true }).waitFor();
    await goto("Popover");
    await btn.focus();
    await check(ui.getByRole("dialog"));
    await p.keyboard.press("Escape");
    await focus(btn);
    await goto("Tooltip");
    await btn.focus();
    await check(ui.getByRole("tooltip"));
    await p.keyboard.press("Escape");
    assert.equal(await ui.getByRole("tooltip").count(), 0);
    await goto("Autocomplete");
    await field.fill("부");
    await field.press("ArrowDown");
    await check(ui.locator(".roots-fly"));
    await field.press("Enter");
    assert.equal(await field.inputValue(), "부산");
    await field.fill("없는 지역");
    await ui.getByRole("status").waitFor();
    await field.press("Escape");
    assert.equal(await field.getAttribute("aria-expanded"), "false");
    await goto("Snackbar");
    const snack = ui.locator(".roots-floating");
    await check(snack);
    const short = await snack.boundingBox();
    assert.equal(short.width, Math.min(440, (await ui.boundingBox()).width));
    for (const text of [
      "목록에서 삭제했어요",
      "선택한 수영장 목록에서 3곳을 삭제했어요. 실행 취소를 누르면 목록에 다시 추가됩니다.",
      "x".repeat(120),
    ]) {
      await p.fill("#ctl-message", text);
      await snack.getByText(text, { exact: true }).waitFor();
      const [a, c] = await Promise.all([
        ui.getByRole("button", { name: "실행 취소" }).boundingBox(),
        ui.getByLabel("알림 닫기").boundingBox(),
      ]);
      assert.equal(a.y + a.height / 2, c.y + c.height / 2);
      assert.equal(c.x + c.width, short.x + short.width - 16);
      assert.ok(await snack.evaluate((e) => e.scrollWidth <= e.clientWidth));
      if (text.length > 30)
        assert.ok(a.y >= (await ui.getByRole("status").boundingBox()).y + 24);
    }
    await ui.getByRole("button", { name: "실행 취소" }).click();
    await p.getByText("작업을 되돌렸어요.").waitFor();
    await goto("Toast");
    await p.selectOption("#ctl-duration", "2000");
    const msg = ui.locator(".roots-floating");
    await msg.waitFor();
    await p.waitForTimeout(2100);
    assert.ok(await msg.isVisible());
    for (const name of [
      "ActionArea",
      "IconButton",
      "TextButton",
      "Card",
      "ListCard",
      "ListCell",
      "SectionHeader",
      "FallbackView",
      "TopNavigation",
    ]) {
      await goto(name);
      await btn.click();
      await p.locator(".roots-floating").waitFor();
    }
    await p.setViewportSize({ width, height: 568 });
    for (const name of ["Menu", "Popover", "Autocomplete", "Tooltip"]) {
      await goto(name);
      const control = ui.locator("button,input").first();
      await control.focus();
      const popup = ui.locator(".roots-fly,.roots-tip");
      await popup.waitFor();
      await popup.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      const bounds = await popup.boundingBox();
      assert.ok(
        bounds.x >= -1 &&
          bounds.x + bounds.width <= width + 1 &&
          bounds.y >= 0 &&
          bounds.y + bounds.height <= 569,
        name + " " + JSON.stringify(bounds),
      );
      if (name === "Popover") assert.ok(bounds.width >= 200);
      await p.keyboard.press("Escape");
      await popup.waitFor({ state: "hidden" });
    }
    await p.close();
  }
  writeFileSync(
    "qa/patterns.json",
    JSON.stringify({ sampleChecks, results, audits, errors }, null, 2),
  );
  assert.deepEqual(errors, []);
  console.log(
    "미리보기 경계",
    sampleChecks,
    "분류·검색·동작 경로",
    results.length,
    "열린 상태 axe 검사",
    audits.length,
    "통과",
  );
} finally {
  await b.close();
  server.httpServer.close();
}
