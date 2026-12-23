import registry from "../../public/registry.json";
export type Value =
  | string
  | boolean
  | number
  | string[]
  | string[][]
  | import("../kit").NavigationGroup[];
export type Controls = Record<string, string | boolean | (string | number)[]>;
export type Item = {
  name: string;
  layer: string;
  category: string;
  reference: string | null;
  ko: string;
  description: string;
  design: {
    layout?: string;
    parts: string[];
    states: string[];
    interaction: string;
    hierarchy: string;
    gap: string;
    customize: string;
  };
  usage: string;
  avoid: string;
  a11y: string;
  dependsOn: string[];
  props: Record<string, Value>;
  controls: Controls;
  source: string;
  url: string;
};
export const items = registry.components as unknown as Item[];
export const coverage = registry.coverage;
export const principles = registry.principles;
export const categories = [...coverage.categories, "Roots"];
export const categoryNames: Record<string, string> = {
  Actions: "동작",
  Contents: "콘텐츠",
  Feedback: "피드백",
  Loading: "로딩",
  Navigations: "탐색",
  Presentation: "오버레이",
  "Selection And Input": "선택과 입력",
  Roots: "Roots 확장",
};
export const layers = ["Atoms", "Molecules", "Organisms", "Templates", "Pages"];
export const labels = [
  "단일 요소",
  "조합 요소",
  "기능 단위",
  "화면 구조",
  "완성 화면",
];
export const version = registry.version;
export const install = registry.install;
export const pages = [
  ["start", "시작하기"],
  ["foundation", "파운데이션"],
  ["components", "컴포넌트"],
  ["guide", "AI 가이드"],
];
export const slug = () =>
  decodeURIComponent(location.hash.replace(/^#\/?/, "")) || "components";
export const match = (i: Item, q: string) =>
  [
    i.name,
    i.reference,
    i.category,
    categoryNames[i.category],
    i.layer,
    i.ko,
    i.description,
  ]
    .join(" ")
    .toLowerCase()
    .replaceAll(" ", "")
    .includes(q.toLowerCase().replaceAll(" ", ""));
export const agentText = (i: Item) =>
  [
    "@roots/ui " + version + " · " + i.layer + " / " + i.name,
    "기능 분류 " + i.category + " · " + (i.reference ?? "Roots 확장"),
    i.description,
    i.usage,
    i.avoid,
    "구성 " + i.design.parts.join(", "),
    "상태 " + i.design.states.join(", "),
    ...(i.design.layout ? [i.design.layout] : []),
    i.design.interaction,
    i.design.hierarchy,
    i.design.gap,
    i.design.customize,
    i.a11y,
    "구현 경로 " + i.source,
    "예제 입력 " + JSON.stringify(i.props),
    "조정 가능 " + JSON.stringify(i.controls),
    "조합 " + (i.dependsOn.join(", ") || "없음"),
    "모션은 public/policy.json의 motion 규격을 적용하고 입력값과 포커스를 유지하세요. 동작 줄이기에서는 즉시 전환합니다.",
    "public/tokens.json의 여백 토큰만 사용하고 소수점 길이, 인라인 스타일, 임의 보정을 금지합니다. npm run verify로 검사하세요.",
  ].join("\n");
