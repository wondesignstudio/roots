#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import parse from "postcss-value-parser";
import ts from "typescript";
import { scales, motion, corners } from "./tokens.mjs";
const cornerValues = { space: new Set(), radius: new Set() };
for (const name of Object.keys(corners)) {
  const id = name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
  for (const field of ["inner", "outer", "inset"])
    cornerValues[field === "inset" ? "space" : "radius"].add(
      "var(--roots-corner-" + id + "-" + field + ")",
    );
}
export const allowSpace = Object.freeze([
  0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 96,
]);
if (JSON.stringify(scales.space) !== JSON.stringify(allowSpace))
  throw Error("space와 승인된 규격이 다릅니다.");
for (const [name, values] of Object.entries(scales)) {
  if (
    values.some((x) => !Number.isSafeInteger(x) || x < 0) ||
    new Set(values).size !== values.length
  )
    throw Error("잘못된 토큰 " + name);
}
const space =
  /^(?:(?:scroll-)?(?:padding|margin)(?:-|$)|(?:grid-)?(?:(?:row|column)-)?gap$|border-spacing$|outline-offset$)/;
const numbers =
  /(?:^|[^\w-])[-+]?(?:\d*\.\d+|\d+[eE][+-]?\d+)(?:[a-z%]+)?(?![\w-])/i;
function isBlack(value) {
  let found = false;
  parse(value).walk((n) => {
    if (
      n.type === "word" &&
      /^(?:black|#000(?:[0-9a-f]|000(?:[0-9a-f]{2})?)?)$/i.test(n.value)
    )
      found = true;
    if (n.type !== "function") return;
    if (n.value.toLowerCase() === "url") return false;
    const args = n.nodes.filter((x) => x.type === "word").map((x) => x.value);
    const zero = (x) => /^0+(?:\.0+)?%?$/.test(x);
    if (
      /^rgba?$/i.test(n.value) &&
      args.length >= 3 &&
      args.slice(0, 3).every(zero)
    )
      found = true;
    if (/^hsla?$/i.test(n.value) && zero(args[2])) found = true;
  });
  return found;
}
export function inspectCSS(source, file = "input.css") {
  const errors = [];
  function report(node, why) {
    errors.push(
      file +
        ":" +
        node.source.start.line +
        " " +
        why +
        " — " +
        node.toString().slice(0, 120),
    );
  }
  const root = postcss.parse(source, { from: file });
  root.walkAtRules((r) => {
    if (numbers.test(r.params)) report(r, "소수점 금지");
  });
  root.walkDecls((d) => {
    const p = d.prop.toLowerCase(),
      v = d.value;
    if (
      /^(?:--|color$|background|outline|border|box-shadow|text-shadow|fill|stroke|filter|caret-color|accent-color|text-decoration|stop-color)/.test(
        p,
      ) &&
      isBlack(v)
    )
      report(d, "순수 검정 대신 네이비 역할 토큰 사용");
    if (/^(?:transition|animation)(?:-|$)/.test(p)) {
      if (
        /(?:^|[\s,])\d+(?:ms|s)\b/i.test(v) ||
        /(?:^|[\s,])(?:ease(?:-in|-out|-in-out)?|linear|cubic-bezier)(?:$|[\s,(])/.test(
          v,
        )
      )
        report(d, "모션 시간과 이징은 Roots 토큰만 사용");
      for (const [, name] of v.matchAll(/--roots-(?:duration|ease)-([\w-]+)/g))
        if (!Object.hasOwn(motion, name)) report(d, "등록되지 않은 모션");
    }
    if (p === "font" && v !== "inherit")
      report(d, "font 단축 속성 대신 서체와 행간 토큰 사용");
    // A hex color such as #0e1015 is not scientific notation.
    if (numbers.test(v.replace(/#[\da-f]{3,8}\b/gi, "")))
      report(d, "소수점 금지");
    if (
      p.startsWith("--roots-") &&
      /^(?:space|corner|height|font|radius|stroke|duration|ease)-/.test(
        p.slice("--roots-".length),
      )
    )
      report(d, "규격 토큰 재정의 금지");
    const family = space.test(p)
      ? "space"
      : p === "font-size"
        ? "font"
        : p === "line-height"
          ? "height"
          : /^border.*radius$/.test(p)
            ? "radius"
            : null;
    if (family) {
      const parts = parse(v)
        .nodes.filter((n) => !["space", "comment"].includes(n.type))
        .map((n) => parse.stringify(n));
      for (const x of parts) {
        if (x === "0" || (p.startsWith("margin") && x === "auto")) continue;
        if (
          !cornerValues[family]?.has(x) &&
          !scales[family].some(
            (n) => x === "var(--roots-" + family + "-" + n + ")",
          )
        )
          report(d, family + " 토큰만 사용");
      }
      if (!parts.length) report(d, "빈 값 금지");
    }
    for (const [, family, num] of v.matchAll(
      /--roots-(space|height|font|stroke|radius)-(\d+)/g,
    )) {
      if (!scales[family].includes(Number(num)))
        report(d, "등록되지 않은 규격");
    }
    if (/^(?:min-|max-)?(?:width|height|block-size|inline-size)$/.test(p)) {
      for (const [, size] of v.matchAll(/(-?\d+)px/g))
        if (Number(size) % 4 !== 0 && ![1, 2, 3].includes(Number(size)))
          report(d, "크기는 4px 배수 또는 얇은 선만 허용");
    }
    if (d.important) report(d, "강제 덮어쓰기 금지");
  });
  return errors;
}
export function inspectJS(source, file = "input.tsx") {
  const tree = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const errors = [];
  function visit(n) {
    if (ts.isJsxAttribute(n)) {
      const prop = n.name.getText(tree),
        value = n.initializer?.getText(tree) || "";
      const spaceProp =
        /^(gap|padding|margin|rowGap|columnGap)(Top|Bottom|Left|Right|Inline|Block|X|Y)?$/.test(
          prop,
        );
      const literal = value.replace(/[{}"'\s]/g, "");
      const invalidSpace =
        spaceProp &&
        (/^[+-]?(?:\d|\.\d)/.test(literal) || /^['"]/.test(value)) &&
        (!/^\d+$/.test(literal) ||
          !allowSpace.includes(Number(literal)) ||
          (n.parent.parent.tagName?.getText(tree) === "Stack" &&
            Number(literal) > 32));
      const bad =
        invalidSpace ||
        (/^(?:fill|stroke|stopColor|color|backgroundColor)$/.test(prop) &&
          isBlack(value.replace(/[{}"']/g, ""))) ||
        prop === "style" ||
        (/^(size|width|height|strokeWidth|rx|ry|gap|padding|margin)$/.test(
          prop,
        ) &&
          numbers.test(value)) ||
        (prop === "className" &&
          /(?:^|[\s"'\x60:])(?:-?m[trblxyse]?|p[trblxyse]?|gap(?:-[xy])?|space-[xy])-(?!roots-)/.test(
            value,
          ));
      if (bad)
        errors.push(
          file +
            ":" +
            (tree.getLineAndCharacterOfPosition(n.getStart(tree)).line + 1) +
            " 임의 스타일 금지 — " +
            n.getText(tree).slice(0, 80),
        );
    }
    ts.forEachChild(n, visit);
  }
  visit(tree);
  return errors;
}
function filesAt(f) {
  if (fs.statSync(f).isDirectory())
    return fs
      .readdirSync(f)
      .filter(
        (n) => !["node_modules", "lib", "dist", ".git", "coverage"].includes(n),
      )
      .flatMap((n) => filesAt(path.join(f, n)));
  return /\.(css|tsx?|jsx?)$/.test(f) ? [f] : [];
}
if (
  process.argv[1] &&
  fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const paths = process.argv.slice(2);
  const files = (paths.length ? paths : ["src"]).flatMap(filesAt);
  if (!files.length) throw Error("검사 대상이 없습니다.");
  const problems = files.flatMap((f) =>
    (f.endsWith(".css") ? inspectCSS : inspectJS)(
      fs.readFileSync(f, "utf8"),
      f,
    ),
  );
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exitCode = 1;
  } else console.log("규격 통과", files.length, "개 파일");
}
