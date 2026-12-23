import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const { version, components, install, principles } = JSON.parse(
  readFileSync("public/registry.json"),
);
const url = "https://wondesignstudio.github.io/roots/";
const repo = "https://github.com/wondesignstudio/roots";

const lines = [
  "# Roots " + version,
  "",
  "React 18.3–19 · MIT · " + repo,
  "Install the versioned package in the target React project and import @roots/ui/style.css once. Keep the product identity and inherit the product font. For a match to the docs, use Pretendard Variable from pretendard@1.3.9.",
  "",
  install,
  "",
  "Start from the closest screen or component below. Each Markdown file includes its React example, usage, dependencies and accessibility notes. Read the installed lib/*.d.ts for actual props. Registry controls are demo values. Replace sample storage, uploads and handlers with product logic.",
  "Use Stack or approved spacing tokens. For nested rounded rectangles sharing an edge inset use tokens.corners. Inner radius is max(0, outer radius minus total inset), including the border. Standalone thumbnails use 12px, card thumbnails 8px. Avoid fractional lengths, negative spacing, inline styles and !important. Use near-black, low-saturation navy and cool gray UI roles (never pure black, including shadows and scrims), shared motion and reduced motion. Use info, success, warning and danger with their matching Soft surface and Line border for feedback. Pair color with explicit text. Preserve keyboard focus. Check mobile, desktop and error states. Run npx --no-install roots-check src on the adopted paths.",
  "",
  "## " + principles.heading,
  principles.summary,
  ...principles.rules.map(
    ({ title, example }) => "- **" + title + "** " + example,
  ),
  "",
  ...[
    "DESIGN.md",
    "policy.json",
    "tokens.json",
    "tokens.css",
    "registry.json",
    "WEB-COVERAGE.md",
  ].map((f) => "- " + url + f),
  "",
  "## Components (" + components.length + ")",
];
mkdirSync("public/components", { recursive: true });
for (const c of components) {
  const path = "components/" + c.name + ".md";
  lines.push(`- [${c.name} · ${c.ko}](${url}${path}) — ${c.description}`);
  const related = c.dependsOn
    .map((n) => `[${n}](${url}components/${n}.md)`)
    .join(", ");
  writeFileSync(
    "public/" + path,
    [
      "# " + c.name + " · " + c.ko,
      "",
      "Roots " + version + " · " + c.layer + " · " + c.category,
      "",
      c.description + " " + c.usage,
      "",
      c.avoid,
      "",
      "## 디자인",
      "",
      "- 구성 · " + c.design.parts.join(" / "),
      ...(c.design.layout ? ["- 형태 · " + c.design.layout] : []),
      "- 상태 · " + c.design.states.join(" / "),
      "- 동작과 표시 · " + c.design.interaction,
      "- 위계 · " + c.design.hierarchy,
      "- 간격 · " + c.design.gap,
      "- 적용 · " + c.design.customize,
      "",
      "**접근성** · " + c.a11y,
      "",
      ...(related ? ["**함께 쓰는 요소** · " + related, ""] : []),
      "## React",
      "",
      "```tsx",
      c.example,
      "```",
      "",
      `[동작 확인](${url}${c.url}) · [원본과 타입](${repo}/blob/main/${c.source}) · [규격](${url}policy.json)`,
      "",
    ].join("\n"),
  );
}
writeFileSync("public/llms.txt", lines.join("\n") + "\n");

// A single fetch for chat tools without recursive browsing, plus an offline archive.
const text = (name) => readFileSync("public/" + name, "utf8");
const full = [
  ...lines.slice(
    0,
    lines.findIndex((line) => line.startsWith("## Components")),
  ),
  "Static HTML, CSS, icons and examples · " +
    url +
    "recipes.html · " +
    url +
    "roots-static.zip",
  "상위 요소에서 --product-data-accent로 MapMarker의 선택 배경과 BarChart의 강조색을 지정합니다. GoogleSignInButton의 로고와 색상은 유지합니다. 정적 예제에는 roots.css, leaflet.js, demo.js, data.json이 있습니다.",
  "## 사용 방법",
  "요청한 화면에 맞는 예제를 아래에서 찾고 제품에 필요한 부분만 조합합니다. 설치 명령은 React 프로젝트용입니다. 다른 환경은 CSS 변수와 정책을 참고합니다. 예제의 API 주소와 저장 동작은 제품에 맞게 바꿉니다.",
  "## Policy",
  text("policy.json"),
  "## CSS tokens",
  text("tokens.css").split("/* Google Identity")[0],
  "## Components · " + components.length,
  ...components.map((c) => text("components/" + c.name + ".md")),
  "## License",
  readFileSync("LICENSE", "utf8"),
].join("\n\n");
writeFileSync("public/llms-full.txt", full);
const { zipSync } = await import("fflate");
const files = Object.fromEntries(
  [
    "llms-full.txt",
    "llms.txt",
    "registry.json",
    "tokens.json",
    "tokens.css",
    "policy.json",
    "AGENTS.md",
    "HANDOFF.md",
    "WEB-COVERAGE.md",
    "DESIGN.md",
    "README.md",
    "Lucide-LICENSE.txt",
    "GoogleSans-LICENSE.txt",
    "Pretendard-LICENSE.txt",
  ].map((name) => [name, readFileSync("public/" + name)]),
);
files["LICENSE"] = readFileSync("LICENSE");
writeFileSync(
  "public/roots-ai-" + version + ".zip",
  zipSync(files, { level: 9, mtime: new Date(2026, 0, 1) }),
);
