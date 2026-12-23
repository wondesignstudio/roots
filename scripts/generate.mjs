import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CalendarDays, Clock } from "lucide-react";
import { createHash } from "node:crypto";
import {
  writeFileSync as write,
  readFileSync as read,
  readdirSync,
} from "node:fs";
import {
  themes,
  corners,
  googleLogo,
  googleSignIn,
  palette,
  scales,
  motion,
  usage,
  weights,
  typeRoles,
  effects,
  layout,
  controlSizes,
} from "./tokens.mjs";
import original from "./catalog.mjs";
import additions, { files, designs } from "./additions.mjs";
const catalog = original.concat(additions);
const source = "https://montage.wanted.co.kr/docs/components";
const groups = JSON.parse(read("scripts/montage.json", "utf8"));
const aliases = {
  "Content badge": "Badge",
  "Section message": "Notice",
  "Progress indicator": "Progress",
  Tab: "Tabs",
  "Form control": "FormField",
};
const mapped = new Map();
for (const [category, entries] of Object.entries(groups)) {
  for (const title of entries) {
    const key =
      aliases[title] ?? title.replace(/ (.)/g, (_, s) => s.toUpperCase());
    if (mapped.has(key) || !catalog.some((c) => c[0] === key))
      throw Error("Unmatched " + title);
    mapped.set(key, { category, reference: title });
  }
}
if (
  mapped.size !== 54 ||
  new Set(catalog.map((c) => c[0])).size !== catalog.length
)
  throw Error("Check component inventory");

const kebab = (k) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const cssVars = (o) =>
  Object.entries(o)
    .map(([k, v]) => "  --roots-" + kebab(k) + ": " + v + ";")
    .join("\n");
const dims = {},
  tokens = {};
for (const [group, values] of Object.entries(scales)) {
  tokens[group] = {};
  for (const v of values) {
    dims[group + "-" + v] = v + "px";
    tokens[group][v] = { $type: "dimension", $value: { value: v, unit: "px" } };
  }
}
const colors = (o) =>
  Object.fromEntries(
    Object.entries(o).map(([k, v]) => [
      k,
      {
        $type: "color",
        $value: {
          colorSpace: "srgb",
          components: v
            .slice(1)
            .match(/../g)
            .map((x) => parseInt(x, 16) / 255),
          alpha: 1,
          hex: v,
        },
      },
    ]),
  );
tokens.corners = corners;
for (const [key, pair] of Object.entries(corners)) {
  for (const [role, value] of Object.entries(pair)) {
    dims["corner-" + kebab(key) + "-" + role] =
      "var(--roots-" +
      (role === "inset" ? "space" : "radius") +
      "-" +
      value +
      ")";
  }
}
tokens.motion = {};
for (const [key, value] of Object.entries(motion)) {
  dims["duration-" + key] = value.duration + "ms";
  dims["ease-" + key] = value.easing;
  tokens.motion[key] = {
    duration: {
      $type: "duration",
      $value: { value: value.duration, unit: "ms" },
    },
    easing: { $type: "string", $value: value.easing },
  };
}
tokens.palette = {};
for (const [hue, ramp] of Object.entries(palette)) {
  tokens.palette[hue] = colors(ramp);
  for (const [tone, value] of Object.entries(ramp))
    dims[hue + "-" + tone] = value;
}
tokens.color = {};
let css =
  ':root, [data-roots-theme="light"] {\n' +
  cssVars(themes.light) +
  '\n}\n[data-roots-theme="dark"] {\n' +
  cssVars(themes.dark) +
  "\n}\n";
for (const [mode, palette] of Object.entries(themes)) {
  tokens.color[mode] = colors(palette);
}
for (const family of ["space", "radius", "stroke", "color"]) {
  for (const name of Object.keys(
    family === "color" ? themes.light : tokens[family],
  )) {
    const description = usage[family][name];
    if (!description) throw Error("Missing description " + family + name);
    if (family === "color")
      for (const mode of ["light", "dark"])
        tokens.color[mode][name].$description = description;
    else tokens[family][name].$description = description;
  }
}
for (const [family, entries] of Object.entries({
  layout,
  control: controlSizes,
})) {
  tokens[family] = {};
  for (const [name, value] of Object.entries(entries)) {
    dims[family + "-" + kebab(name)] = value + "px";
    tokens[family][name] = {
      $type: "dimension",
      $value: { value, unit: "px" },
    };
  }
}
tokens.weight = {};
tokens.effects = {};
for (const weight of weights) {
  dims["weight-" + weight] = weight;
  tokens.weight[weight] = { $type: "number", $value: weight };
}
for (const [name, value] of Object.entries(effects)) {
  dims[kebab(name)] = value;
  tokens.effects[name] = { $type: "string", $value: value };
}
tokens.typography = typeRoles.map(([name, size, height, weight]) => {
  if (
    !scales.font.includes(size) ||
    !scales.height.includes(height) ||
    !weights.includes(weight)
  )
    throw Error(name);
  return { name, size, height, weight };
});
tokens.googleSignIn = Object.fromEntries(
  Object.entries(googleSignIn)
    .map(([name, v]) => ["google-" + name, v])
    .map(([k, v]) => {
      dims[k] = v;
      return [k, { $type: "string", $value: v }];
    }),
);
// Alpha masks share the editable library's 20px icons. The host field supplies the color.
for (const [name, icon] of [
  ["date", CalendarDays],
  ["time", Clock],
]) {
  const svg = renderToStaticMarkup(
    createElement(icon, { size: 20, color: "#fff" }),
  );
  dims["picker-" + name] =
    'url("data:image/svg+xml;base64,' +
    Buffer.from(svg).toString("base64") +
    '")';
}
css = ":root {\n" + cssVars(dims) + "\n}\n" + css;
let specimens = "";
for (const { size, height, weight } of tokens.typography) {
  specimens +=
    '.foundation-type[data-size="' +
    size +
    '"] { font-size:var(--roots-font-' +
    size +
    ");line-height:var(--roots-height-" +
    height +
    ");font-weight:var(--roots-weight-" +
    weight +
    "); }\n";
}
for (const [family, property] of Object.entries({
  radius: "border-radius",
  space: "width",
  stroke: "height",
  weight: "font-weight",
  height: "height",
})) {
  for (const n of Object.keys(tokens[family]))
    specimens +=
      ".foundation-" +
      family +
      '[data-value="' +
      n +
      '"] { ' +
      property +
      ": var(--roots-" +
      family +
      "-" +
      n +
      "); }\n";
}
write("public/specimens.css", specimens);
const save = (f, o) =>
  write("public/" + f + ".json", JSON.stringify(o, null, 2) + "\n");
const stackSpace = scales.space.filter((x) => x <= 32);
write(
  "src/kit/space.ts",
  "// Generated by scripts/generate.mjs\nexport const stackSpace = [" +
    stackSpace.join(", ") +
    "] as const;\n",
);
for (const x of stackSpace)
  for (const prop of ["gap", "padding"])
    css +=
      ".roots-flow[data-" +
      prop +
      '="' +
      x +
      '"] { ' +
      prop +
      ": var(--roots-space-" +
      x +
      "); }\n";
save("policy", {
  radius: scales.radius,
  corners,
  stroke: scales.stroke,
  weights,
  controlSizes,
  layout,
  space: scales.space,
  unit: "px",
  integerLengths: true,
  motion,
  reducedMotion:
    "Respect prefers-reduced-motion. Preserve state across updates.",
  color:
    "Use near-black, low-saturation navy and cool gray roles for Roots UI. Never use pure black, even in shadows or scrims. Choose palette primitives for media, charts or product branding. Pair states with labels, icons and contrast.",
  stackSpace,
  spacing: "Use var(--roots-space-N), zero, or auto on margin only",
  forbid: [
    "negative spacing",
    "inline styles",
    "!important",
    "decimal CSS values",
  ],
  check: "roots-check src",
});
css +=
  "@media (prefers-reduced-motion: reduce) { :root, [data-roots-theme] { --roots-duration-layout: 0ms; --roots-duration-feedback: 0ms; } }\n";
save("tokens", tokens);
const fontDir = "node_modules/@fontsource/google-sans/";
write("public/GoogleSans-LICENSE.txt", read(fontDir + "LICENSE"));
const latin = read(
  fontDir + "files/google-sans-latin-500-normal.woff2",
).toString("base64");
css +=
  "\n/* Google Identity · https://developers.google.com/identity/branding-guidelines */\n:root{--roots-google-logo:url(data:image/png;base64," +
  googleLogo +
  ')}\n@font-face{font-family:"Google Sans";font-style:normal;font-weight:500;font-display:swap;src:url(data:font/woff2;base64,' +
  latin +
  ') format("woff2");unicode-range:U+0000-00FF}\n';
write("public/tokens.css", css);
const { version } = JSON.parse(read("package.json"));
const all = catalog.map(
  ([
    name,
    layer,
    ko,
    description,
    usage,
    avoid,
    a11y,
    dependsOn,
    props,
    controls,
    slots,
  ]) => ({
    name,
    layer,
    ko,
    description,
    usage,
    avoid,
    a11y,
    dependsOn,
    props,
    controls,
    slots,
    design: designs[name],
    ...(mapped.get(name) ?? { category: "Roots", reference: null }),
    source:
      files[name] ??
      "src/kit/" +
        (layer === "Atoms"
          ? "atoms"
          : layer === "Molecules"
            ? "molecules"
            : "screens") +
        ".tsx",
    url: "#/" + name,
  }),
);
for (const item of all) {
  if (!item.design) throw Error("Missing design " + item.name);
  if (item.dependsOn.some((d) => !all.find((a) => a.name === d)))
    throw Error("unknown dependency " + item.name);
}
// Immutable file names keep lockfiles valid when the design changes.
const hash = createHash("sha256");
for (const path of [
  "package.json",
  "package-lock.json",
  "index.html",
  "DESIGN.md",
  "WEB-COVERAGE.md",
  "README.md",
  "AGENTS.md",
  "HANDOFF.md",
  "public/mark.svg",
  ...["src", "scripts"].flatMap((dir) =>
    readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile() && /\.(css|tsx?|mjs|json)$/.test(e.name))
      .map((e) => e.parentPath + "/" + e.name),
  ),
].sort()) {
  hash.update(path).update("\0").update(read(path)).update("\0");
}
const revision = hash.digest("hex").slice(0, 16);
// Keep the web guide and AI handoff aligned with the authored design notes.
const section = read("DESIGN.md", "utf8")
  .split(/^## /m)
  .find((part) => part.startsWith("화면을 덜어내는 7가지 원칙"));
if (!section) throw Error("Missing design principles");
const [intro, ...entries] = section.trim().split(/^### /m);
const [heading, summary] = intro.trim().split(/\n\n/);
const rules = entries.map((entry) => {
  const [title, example] = entry.trim().split(/\n\n/);
  return { title, example };
});
if (rules.length !== 7 || rules.some((rule) => !rule.title || !rule.example))
  throw Error("Incomplete design principles");
save("registry", {
  principles: { heading, summary, rules },
  version,
  revision,
  install:
    "npm install https://wondesignstudio.github.io/roots/roots-ui-" +
    revision +
    ".tgz",
  package: "@roots/ui",
  coverage: {
    source,
    date: "2026-12-21",
    count: mapped.size,
    categories: Object.keys(groups),
  },
  entry: "src/kit/index.ts",
  style: "@roots/ui/style.css",
  tokens: "tokens.json",
  components: all,
});
for (const name of [
  "AGENTS.md",
  "README.md",
  "HANDOFF.md",
  "DESIGN.md",
  "WEB-COVERAGE.md",
])
  write("public/" + name, read(name));
