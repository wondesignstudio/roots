import { createServer } from "node:http";
import { build } from "esbuild";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Mount the exact package examples outside the documentation provider.
export async function checkInstalledUi(cwd, p) {
  const { components } = JSON.parse(
    readFileSync(join(cwd, "node_modules/@roots/ui/public/registry.json")),
  );
  const names = [
    "Alert",
    "Popup",
    "BottomSheet",
    "Toast",
    "Snackbar",
    "Menu",
    "Popover",
    "Tooltip",
    "Autocomplete",
  ];
  const modules = Object.fromEntries(
    names.map((n) => [
      n,
      components
        .find((i) => i.name === n)
        .example.replace('import "@roots/ui/style.css"', ""),
    ]),
  );
  const script = await build({
    stdin: {
      contents:
        'import {createRoot} from "react-dom/client";import {Thumbnail,FileUpload,multipartUpload} from "@roots/ui";window.transfer=()=>root.render(<FileUpload label="첨부" upload={multipartUpload("/upload")}/>);window.thumb=src=>root.render(<Thumbnail src={src} alt="표지" ratio="wide"/>);' +
        names.map((n) => "import " + n + ' from "sample:' + n + '";').join("") +
        'const root=createRoot(document.querySelector("main"));const kit={' +
        names.join(",") +
        "};window.sample=name=>{const UI=kit[name];root.render(<UI key={name}/>)};",
      loader: "jsx",
      resolveDir: cwd,
    },
    write: false,
    bundle: true,
    jsx: "automatic",
    platform: "browser",
    define: { "process.env.NODE_ENV": '"production"' },
    plugins: [
      {
        name: "registry",
        setup(b) {
          b.onResolve({ filter: /^sample:/ }, (args) => ({
            path: args.path.slice(7),
            namespace: "samples",
          }));
          b.onLoad({ filter: /.*/, namespace: "samples" }, (args) => ({
            contents: modules[args.path],
            loader: "tsx",
            resolveDir: cwd,
          }));
        },
      },
    ],
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(6000);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.setContent(
    '<!doctype html><html lang="ko"><style>' +
      readFileSync(join(cwd, "node_modules/@roots/ui/lib/style.css"), "utf8") +
      "main{display:grid;justify-items:center;padding-top:320px}</style><body><main></main></body></html>",
  );
  await p.addScriptTag({ content: script.outputFiles[0].text });
  for (const width of [320, 1440]) {
    await p.setViewportSize({ width, height: 568 });
    const image = p.locator(".roots-thumb img");
    const fallback = p.locator(".roots-thumb-icon");
    const render = (src) => p.evaluate((source) => window.thumb(source), src);
    await render("");
    await fallback.waitFor();
    const bounds = await p.locator(".roots-thumb").boundingBox();
    await render("data:image/png;base64,AA==");
    await p.waitForFunction(
      () =>
        document.querySelector(".roots-thumb-icon") &&
        !document.querySelector(".roots-thumb img"),
    );
    await render(
      "data:image/svg+xml," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="90"><rect width="100" height="90"/></svg>',
        ),
    );
    await image.waitFor();
    await image.evaluate((el) => el.decode());
    assert.equal(await image.getAttribute("alt"), "표지");
    assert.equal(await fallback.count(), 0);
    assert.deepEqual(await p.locator(".roots-thumb").boundingBox(), bounds);
    await render("data:image/png;base64,AA==");
    await fallback.waitFor();
    assert.equal(await image.count(), 0);
    assert.deepEqual(await p.locator(".roots-thumb").boundingBox(), bounds);
    for (const name of names) {
      await p.mouse.move(0, 0);
      await p.evaluate((n) => {
        window.sample(n);
        return new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(() => r(true))),
        );
      }, name);
      const trigger = p.locator("main :is(button,input)").first();
      await trigger.waitFor();
      assert.equal(
        await p
          .locator(
            "dialog[open],.roots-floating,.roots-fly:visible,.roots-tip:visible",
          )
          .count(),
        0,
        name,
      );
      await trigger.click();
      if (["Alert", "Popup", "BottomSheet"].includes(name)) {
        const dialog = p.locator("dialog[open]");
        await dialog.waitFor();
        assert.ok(
          await dialog.evaluate(
            (d) => d.matches(":modal") && d.contains(document.activeElement),
          ),
        );
        await p.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        assert.ok(await trigger.evaluate((e) => document.activeElement === e));
        await trigger.click();
        await dialog.locator(".roots-actions button").last().click();
        await dialog.waitFor({ state: "hidden" });
      } else if (["Toast", "Snackbar"].includes(name)) {
        const msg = p.locator(".roots-floating");
        await msg.waitFor();
        if (name === "Snackbar") {
          const rect = await msg.boundingBox();
          assert.equal(rect.width, Math.min(440, width - 32));
          assert.equal(rect.x, (width - rect.width) / 2);
          await msg.getByText("실행 취소").click();
        }
        await msg.waitFor({ state: "hidden" });
      } else {
        const popup = p.locator(".roots-fly,.roots-tip");
        await popup.waitFor();
        const r = await popup.boundingBox();
        assert.ok(
          r.x >= -1 &&
            r.x + r.width <= width + 1 &&
            r.y >= -1 &&
            r.y + r.height <= 569,
          name + " " + JSON.stringify(r),
        );
        await p.keyboard.press("Escape");
        await popup.waitFor({ state: "hidden" });
      }
    }
  }
  // Verify that the packaged multipart adapter sends bytes only to this ephemeral loopback server.
  const requests = [];
  const endpoint = createServer(async (req, res) => {
    if (req.url === "/upload" && req.method === "POST") {
      const body = [];
      for await (const chunk of req) body.push(chunk);
      requests.push([
        req.headers["content-type"],
        Buffer.concat(body).toString(),
      ]);
      res.writeHead(requests.length === 1 ? 503 : 201).end();
    } else {
      res
        .writeHead(200, { "content-type": "text/html;charset=utf-8" })
        .end(
          '<!doctype html><html lang="ko"><body><main></main></body></html>',
        );
    }
  });
  await new Promise((resolve) => endpoint.listen(0, "127.0.0.1", resolve));
  try {
    await p.goto("http://127.0.0.1:" + endpoint.address().port + "/");
    await p.addStyleTag({
      content: readFileSync(
        join(cwd, "node_modules/@roots/ui/lib/style.css"),
        "utf8",
      ),
    });
    await p.addScriptTag({ content: script.outputFiles[0].text });
    await p.evaluate(() => window.transfer());
    const file = p.locator("input[type=file]");
    await file.setInputFiles({
      name: "demo.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("roots-qa-file"),
    });
    await p.getByRole("button", { name: "전송", exact: true }).click();
    await p.getByText(/실패 ·/).waitFor();
    await p.getByRole("button", { name: "재시도" }).click();
    await p.getByText("완료 · 100%").waitFor();
    assert.equal(requests.length, 2);
    for (const [contentType, data] of requests) {
      assert.match(contentType, /multipart\/form-data/);
      assert.match(data, /name="file"; filename="demo.txt"/);
      assert.match(data, /roots-qa-file/);
    }
    console.log("설치 패키지의 로컬 파일 전송과 503 응답 후 재시도 확인");
  } finally {
    await new Promise((resolve) => endpoint.close(resolve));
  }
  assert.deepEqual(errors, []);
  console.log(
    "설치한 패키지 예제 9종 × 2개 화면에서 모달 포커스, 닫기, 알림 시간 및 레이어 경계 통과",
  );
}
