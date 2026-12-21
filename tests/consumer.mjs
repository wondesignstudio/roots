import { checkInstalledUi } from "./installed-ui.mjs";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { chromium } from "playwright";
const cwd = mkdtempSync(join(tmpdir(), "roots-consumer-"));
const write = (name, body) => writeFileSync(join(cwd, name), body);
const run = (command, args) =>
  execFileSync(command, args, { cwd, encoding: "utf8" });
try {
  const { version, devDependencies } = JSON.parse(readFileSync("package.json"));
  const tgz = resolve("roots-ui-" + version + ".tgz");
  write("package.json", JSON.stringify({ private: true, type: "module" }));
  run("npm", [
    "install",
    "--prefer-offline",
    "--no-audit",
    "--no-fund",
    "--ignore-scripts",
    tgz,
    "react@" + devDependencies.react,
    "react-dom@" + devDependencies["react-dom"],
  ]);
  write(
    "test.mjs",
    `
import {createElement as h} from "react"
import {renderToString} from "react-dom/server"
import * as kit from "@roots/ui"
import {readFileSync} from "node:fs"
import assert from "node:assert/strict"
for(const file of ["tokens.css","tokens.json","registry.json","style.css","policy.json"])assert.ok(readFileSync(new URL(import.meta.resolve("@roots/ui/"+file))).length>0)
const registry=JSON.parse(readFileSync(new URL(import.meta.resolve("@roots/ui/registry.json"))))
for(const item of registry.components)assert.ok(kit[item.name] && item.example.includes(item.name))
for (const [alias,original] of Object.entries({ContentBadge:"Badge",Tab:"Tabs",SectionMessage:"Notice",ProgressIndicator:"Progress",FormControl:"FormField"})) assert.equal(kit[alias],kit[original])
const html=renderToString(h("main",null,h(kit.Stack,{padding:16,gap:8},h(kit.Button,null,"첫 번째"),h(kit.Button,null,"두 번째")),h(kit.SettingsPage,{onSave:async()=>{}}), h(kit.FormControl,{label:"예약일",hint:"예약 날짜 선택",renderControl:p=>h(kit.DatePicker,p)}), h(kit.Chip,{label:"주간",selected:true}), h(kit.ProgressTracker,{step:2, items:["기본","설정","저장"]}),h(kit.Stack,{gap:7,padding:1.5},"fallback")))
console.log(html)
`,
  );
  const html = run("node", ["test.mjs"]);
  assert.match(html, /알림 설정/);
  write(
    "pass.css",
    ".x{margin:0 auto;padding:var(--roots-space-16);gap:var(--roots-space-8)}",
  );
  run("node_modules/.bin/roots-check", ["pass.css"]);
  write("fail.css", ".x{margin:-4px;padding:10px;gap:1.5px}");
  const bad = spawnSync("node_modules/.bin/roots-check", ["fail.css"], {
    cwd,
    encoding: "utf8",
  });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /소수점/);
  assert.match(bad.stderr, /space 토큰/);
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    await p.setContent(
      '<!DOCTYPE html><html lang="ko"><style>button,input,select{font:inherit}' +
        readFileSync(
          join(cwd, "node_modules/@roots/ui/lib/style.css"),
          "utf8",
        ) +
        "</style><body>" +
        html +
        "</body></html>",
    );
    assert.equal(
      await p
        .getByLabel("예약일")
        .evaluate(
          (e) =>
            document.getElementById(e.getAttribute("aria-describedby"))
              .textContent,
        ),
      "예약 날짜 선택",
    );
    assert.equal(
      await p
        .locator(".roots-chip")
        .evaluate((e) => getComputedStyle(e).minHeight),
      "40px",
    );
    for (const width of [320, 390, 1024]) {
      await p.setViewportSize({ width, height: 900 });
      const values = await p.evaluate(() => {
        const main = document.querySelector("main");
        const a = getComputedStyle(main.firstElementChild),
          z = getComputedStyle(main.lastElementChild);
        return [
          a.gap,
          a.padding,
          z.gap,
          z.padding,
          document.documentElement.scrollWidth <= innerWidth,
          document.querySelector("button").offsetHeight,
        ];
      });
      assert.deepEqual(values, ["8px", "16px", "8px", "0px", true, 48]);
    }
    await checkInstalledUi(cwd, p);
  } finally {
    await b.close();
  }
  console.log(
    "패키지 설치, 서버 렌더링, 스타일 적용, 잘못된 간격 대체, 검사기 정상 및 오류 종료 확인",
  );
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
