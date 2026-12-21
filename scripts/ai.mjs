import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const { version, components } = JSON.parse(
  readFileSync("public/registry.json"),
);
const url = "https://wondesignstudio.github.io/roots/";
const repo = "https://github.com/wondesignstudio/roots";
const install = `npm install ${repo}/releases/download/v${version}/roots-ui-${version}.tgz`;
const lines = [
  "# Roots " + version,
  "",
  "React 18.3–19 · MIT · " + repo,
  "Install the versioned package in the target React project and import @roots/ui/style.css once. Keep the product identity and inherit the product font. For a match to the docs, use Pretendard Variable from pretendard@1.3.9.",
  "",
  install,
  "",
  "Start from the closest screen or component below. Each Markdown file includes its React example, usage, dependencies and accessibility notes. Read the installed lib/*.d.ts for actual props. Registry controls are demo values. Replace sample storage, uploads and handlers with product logic.",
  "Use Stack or approved spacing tokens. Avoid fractional lengths, negative spacing, inline styles and !important. Use neutral UI roles, shared motion and reduced motion. Preserve keyboard focus. Check mobile, desktop and error states. Run npx --no-install roots-check src on the adopted paths.",
  "",
  ...[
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
      "**접근성** · " + c.a11y,
      "",
      ...(related ? ["**함께 쓰는 요소** · " + related, ""] : []),
      "## React",
      "",
      "```tsx",
      c.example,
      "```",
      "",
      `[동작 확인](${url}${c.url}) · [원본과 타입](${repo}/blob/v${version}/${c.source}) · [규격](${url}policy.json)`,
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
  "## 사용 방법",
  "요청한 화면에 맞는 예제를 아래에서 찾고 제품에 필요한 부분만 조합합니다. 설치 명령은 React 프로젝트용입니다. 다른 환경은 CSS 변수와 정책을 참고합니다. 예제의 API 주소와 저장 동작은 제품에 맞게 바꿉니다.",
  "## Policy",
  text("policy.json"),
  "## CSS tokens",
  text("tokens.css"),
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
    "Pretendard-LICENSE.txt",
  ].map((name) => [name, readFileSync("public/" + name)]),
);
files["LICENSE"] = readFileSync("LICENSE");
writeFileSync(
  "public/roots-ai-" + version + ".zip",
  zipSync(files, { level: 9, mtime: new Date(2026, 0, 1) }),
);
