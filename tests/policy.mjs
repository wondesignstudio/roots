import { inspectCSS, inspectJS } from "../scripts/guard.mjs";
import assert from "node:assert/strict";
for (const rule of [
  "color:#000",
  "background:#000000",
  "fill:black",
  "box-shadow:0 0 0 #0005",
  "outline:solid #00000033",
  "--shade:rgb(0 0 0 / 20%)",
  "color:rgba(0,0,0,1)",
  "color:hsl(210 20% 0%)",
  "font:12px/17px sans-serif",
  "padding:5px",
  "border-radius:var(--roots-corner-card-inset)",
  "padding:var(--roots-corner-list-inner)",
  "border-radius:var(--roots-corner-unknown-inner)",
  "--roots-corner-card-inner:12px",
  "transition: transform 90ms ease",
  "transition-duration:var(--roots-duration-tiny)",
  "--roots-ease-layout:ease-in",
  "margin:8px",
  "padding-inline:var(--roots-space-6)",
  "padding:0 3px",
  "margin:-4px",
  "row-gap:1rem",
  "gap:calc(var(--roots-space-4) + 1px)",
  "gap:var(--roots-space-8,5px)",
  "margin:var(--x)",
  "margin:auto -1px",
  "padding-block-end:1.5px",
  "height:41px",
  "font-size:14.5px",
  "width:.5em",
  "border:0.5px solid red",
  "--roots-space-8:7px",
  "transform:translateX(-0.5px)",
  "width:1.5%",
  "line-height:1.4",
  "padding:var(--roots-space-12)!important",
]) {
  assert.ok(inspectCSS(".bad{" + rule + "}").length, rule);
}
assert.deepEqual(
  inspectCSS(
    ".good{margin:0 auto;gap:var(--roots-space-8);padding:var(--roots-space-12) var(--roots-space-4);width:100%}",
  ),
  [],
);
for (const jsx of [
  '<path fill="#000"/>',
  '<svg stroke={"black"}/>',
  "<Stack padding={36}/>",
  "<Stack gap={7}/>",
  "<Stack gap={-4}/>",
  "<Row marginLeft={9}/>",
  "<div style={{margin:3}}/>",
  '<div className="py-3"/>',
  "<Icon size={17.5}/>",
])
  assert.ok(inspectJS(jsx).length);
console.log("정상 규격 허용 및 규격 위반 차단 확인");

assert.deepEqual(inspectJS("<Stack padding={24} gap={0} />"), []);

import { themes, effects } from "../scripts/tokens.mjs";
import { readFileSync } from "node:fs";
const channels = (value) =>
  value
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16));
const lightness = (value) =>
  channels(value).reduce((sum, c, i) => {
    const n = c / 255;
    return (
      sum +
      [0.2126, 0.7152, 0.0722][i] *
        (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
    );
  }, 0);
const floor = themes.dark.canvas;
assert.equal(floor, "#0e1015");
const themeTokens = JSON.parse(
  readFileSync("public/tokens.json", "utf8"),
).color;
for (const [mode, roles] of Object.entries(themes)) {
  for (const [key, value] of Object.entries(roles)) {
    assert.match(value, /^#[0-9a-f]{6}$/);
    const [r, g, b] = channels(value);
    assert.ok(lightness(value) >= lightness(floor), mode + " " + key);
    if (!/^(info|success|warning|danger)(Soft|Line)?$/.test(key))
      assert.ok(
        value === "#ffffff" ||
          (r < g &&
            g < b &&
            b - r <= (r < 100 ? 20 : 48) &&
            lightness(value) >= lightness(floor)),
        mode + " " + key + " 네이비·쿨그레이 규격",
      );
    assert.equal(themeTokens[mode][key].$value.hex, value);
  }
  for (const [fg, bg] of [
    ["ink", "canvas"],
    ["muted", "canvas"],
    ["muted", "surface"],
    ["onAction", "action"],
    ["onAction", "pressed"],
    ...["info", "success", "warning", "danger"].flatMap((role) => [
      [role, "surface"],
      [role, "canvas"],
      [role, "subtle"],
    ]),
    ["info", "infoSoft"],
    ["danger", "dangerSoft"],
    ["success", "successSoft"],
    ["warning", "warningSoft"],
    ["edge", "surface"],
  ]) {
    const a = lightness(roles[fg]),
      b = lightness(roles[bg]);
    assert.ok(
      (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >=
        (fg === "edge" ? 3 : 4.5),
      mode + " " + fg + "/" + bg,
    );
  }
}
for (const name of ["shadowLow", "shadowRaised", "shadowOverlay", "scrim"])
  assert.equal(effects[name].slice(-9, -2), floor);
assert.ok(
  readFileSync("public/mark.svg", "utf8").includes(
    'fill="' + themes.light.ink + '"',
  ),
);
assert.deepEqual(
  inspectCSS(
    "a{color:var(--roots-ink);background:url(#000);border-color:#0e1015}",
  ),
  [],
);
console.log("네이비·쿨그레이 토큰, 그림자, 글자 대비와 마크 확인");

// Enforce the library policy on the reference site as well.
import postcss from "postcss";
import { readdirSync } from "node:fs";
const variables = new Set(
  Array.from(
    readFileSync("public/tokens.css", "utf8").matchAll(/(--roots-[\w-]+):/g),
    (m) => m[1],
  ),
);
for (const folder of ["src/docs", "src/kit"]) {
  for (const file of readdirSync(folder).filter((f) => f.endsWith(".css"))) {
    const path = folder + "/" + file;
    postcss.parse(readFileSync(path, "utf8")).walkDecls((d) => {
      const where = path + " " + d.toString();
      for (const [, name] of d.value.matchAll(/var\((--roots-[\w-]+)/g))
        assert.ok(variables.has(name), where);
      assert.doesNotMatch(
        d.value,
        /#(?:[a-f0-9]{3,8})\b|\b(?:rgba?|hsla?|oklch)\(|\b(?:black|white)\b/i,
        where,
      );
      if (d.prop === "font-weight")
        assert.match(d.value, /^var\(--roots-weight-\d+\)$/, where);
      if (/^(?:border(?:-[a-z]+)?|outline)$/.test(d.prop))
        assert.doesNotMatch(d.value, /\d+px/, where);
      assert.ok(!d.prop.startsWith("--roots-"), where);
    });
  }
}
console.log("사이트와 컴포넌트의 색상, 굵기, 선, 변수 연결 확인");

// Color primitives must round-trip into the same CSS and JSON distributed to consumers.
import { palette } from "../scripts/tokens.mjs";
const json = JSON.parse(readFileSync("public/tokens.json", "utf8")).palette;
const css = readFileSync("public/tokens.css", "utf8");
assert.equal(Object.keys(json).length, 12);
const seen = new Set();
for (const [name, scale] of Object.entries(palette)) {
  assert.deepEqual(
    Object.keys(scale).map(Number),
    [50, 100, 200, 300, 400, 500, 600, 700, 800, 900],
  );
  let previous = Infinity;
  for (const [level, hex] of Object.entries(scale)) {
    assert.match(hex, /^#[\da-f]{6}$/);
    assert.ok(css.includes("--roots-" + name + "-" + level + ": " + hex + ";"));
    const value = json[name][level].$value;
    assert.equal(value.hex, hex);
    const brightness = value.components.reduce(
      (sum, c, j) =>
        sum +
        [0.2126, 0.7152, 0.0722][j] *
          (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4),
      0,
    );
    assert.ok(brightness < previous, name + " " + level);
    previous = brightness;
    seen.add(hex);
  }
}
assert.equal(seen.size, 120);
for (const dir of ["src/docs", "src/kit"]) {
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    const markup = readFileSync(dir + "/" + file, "utf8");
    for (const [, name] of markup.matchAll(/var\((--roots-[\w-]+)\)/g))
      assert.ok(variables.has(name), file + " " + name);
    assert.doesNotMatch(
      markup,
      /(?:fill|stroke|stopColor|color)=["']#(?:[\da-f]{3,8})["']/i,
    );
  }
}
console.log("팔레트 120색, 명도 순서, CSS·JSON 일치 및 그림 변수 확인");
