import { CornerDemo } from "./GuideFigures";
import { useEffect, useState, type ReactNode } from "react";
import {
  Copy,
  Check,
  MoveHorizontal,
  Radius,
  Contrast,
  Type,
  Layers,
  PanelsTopLeft,
  Activity,
  Minus,
  Download,
} from "lucide-react";
import {
  InPageNavigation,
  Button,
  Select,
  Stack,
  Badge,
  Loading,
  type StackSpace,
} from "../kit";
import { StatusExamples } from "./ComponentGuide";
import t from "../../public/tokens.json";
import "../../public/specimens.css";
import "./foundation.css";
export const chapters = [
  { id: "spacing", title: "Spacing", ko: "간격과 여백", icon: MoveHorizontal },
  { id: "radius", title: "Border radius", ko: "모서리", icon: Radius },
  { id: "color", title: "Color", ko: "색상", icon: Contrast },
  { id: "typography", title: "Typography", ko: "타이포그래피", icon: Type },
  { id: "stroke", title: "Stroke", ko: "선과 포커스", icon: Minus },
  { id: "elevation", title: "Elevation", ko: "그림자와 배경", icon: Layers },
  { id: "layout", title: "Layout", ko: "화면과 크기", icon: PanelsTopLeft },
  { id: "motion", title: "Motion", ko: "모션", icon: Activity },
];
const chapterIds = chapters.map((c) => c.id);
export function FoundationLinks({ close }: { close?: () => void }) {
  return (
    <div className="foundation-links">
      <InPageNavigation
        embedded
        label="파운데이션 항목"
        ids={chapterIds}
        items={chapters.map((c) => c.title)}
        icons={chapters.map(({ icon: Icon, id }) => (
          <Icon key={id} size={18} aria-hidden />
        ))}
        onNavigate={close}
        hrefPrefix="#/foundation/"
        offset={112}
      />
    </div>
  );
}
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
function Token({ name }: { name: string }) {
  const token = "--roots-" + kebab(name);
  const [copied, set] = useState(false);
  const [fail, fallback] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => set(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <Button
      size="small"
      variant="ghost"
      aria-label={token + " 복사"}
      data-token={token}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText("var(" + token + ")");
          set(true);
          fallback(false);
        } catch {
          fallback(true);
        }
      }}
    >
      <code>{fail ? "var(" + token + ")" : token}</code>
      {copied ? (
        <span role="status">복사됨</span>
      ) : (
        <Copy aria-hidden size={14} />
      )}
    </Button>
  );
}
function Chapter({
  id,
  intro,
  children,
}: {
  id: string;
  intro: string;
  children: ReactNode;
}) {
  const c = chapters.find((x) => x.id === id)!;
  return (
    <section
      id={id}
      className="foundation-section"
      aria-labelledby={id + "-heading"}
    >
      <h2 id={id + "-heading"}>
        {c.title}
        <span>{c.ko}</span>
      </h2>
      <p>{intro}</p>
      {children}
    </section>
  );
}
const entries = <T extends object>(data: T) =>
  Object.entries(data) as [keyof T & string, T[keyof T]][];
function Spacing() {
  const options = Object.keys(t.space)
    .filter((n) => +n <= 32)
    .map((n) => ({ value: n, label: n + "px" }));
  const [gap, change] = useState("8"),
    [pad, padding] = useState("16");
  return (
    <Chapter
      id="spacing"
      intro="4px를 기준으로 아래 17개 값만 씁니다. 형제 요소 사이는 부모의 gap으로, 테두리와 내용 사이는 padding으로 정합니다."
    >
      <div className="space-lab">
        <div className="space-box">
          <div>
            <Stack
              gap={Number(gap) as StackSpace}
              padding={Number(pad) as StackSpace}
            >
              <Badge tone="neutral">기획</Badge>
              <Badge tone="neutral">디자인</Badge>
              <Badge tone="neutral">개발</Badge>
            </Stack>
          </div>
        </div>
        <div className="space-fields">
          <label>
            요소 사이 <code>gap</code>
            <Select
              label="요소 사이"
              compact
              value={gap}
              onChange={(e) => change(e.target.value)}
              options={options}
            />
          </label>
          <label>
            안쪽 여백 <code>padding</code>
            <Select
              label="안쪽 여백"
              compact
              value={pad}
              onChange={(e) => padding(e.target.value)}
              options={options}
            />
          </label>
        </div>
      </div>
      <div className="scale-list">
        {entries(t.space).map(([n, item]) => (
          <div className="scale-row" key={n}>
            <strong>{n}px</strong>
            <span className="bar-scale" aria-hidden>
              <i className="foundation-space" data-value={n} />
            </span>
            <Token name={"space-" + n} />
            <span>{item.$description}</span>
          </div>
        ))}
      </div>
      <p className="rule-text">
        <a href="#/Stack">Stack</a>은 0~32px를 지원합니다. 더 넓은 간격은 부모
        레이아웃에서 지정하세요. 6px, 18px, 44px와 소수점·음수 여백은 허용하지
        않습니다. 중앙 정렬에는 margin의 auto를 쓸 수 있습니다.
      </p>
    </Chapter>
  );
}
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const s = parseInt(hex.slice(start, start + 2), 16) / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const navyHex = t.color.light.ink.$value.hex;
const navyLight = luminance(navyHex);
function navyContrast(light: number) {
  return (
    (Math.max(light, navyLight) + 0.05) / (Math.min(light, navyLight) + 0.05)
  );
}
const swatches = entries(t.palette);
const levels = Object.keys(t.palette.blue);
function Spectrum() {
  const [position, choose] = useState(
    swatches.findIndex(([name]) => name === "blue") * levels.length +
      levels.indexOf("600"),
  );
  const [name, colors] = swatches[Math.floor(position / levels.length)];
  const tone = levels[position % levels.length];
  const value = colors[tone as keyof typeof colors].$value.hex;
  const light = luminance(value);
  const variable = name + "-" + tone;
  return (
    <div className="spectrum">
      <div className="spectrum-head">
        <svg width="56" height="56" aria-hidden>
          <rect width="100%" height="100%" fill={value} />
        </svg>
        <div>
          <div className="color-name" aria-live="polite" aria-atomic="true">
            <strong>
              {name} {tone}
            </strong>
            <code>{value.toUpperCase()}</code>
          </div>
          <Token key={variable} name={variable} />
        </div>
        <div className="legibility">
          <span>
            흰 글자 <b>{(1.05 / (light + 0.05)).toFixed(2)} ∶ 1</b>
          </span>
          <span>
            네이비 글자 <b>{navyContrast(light).toFixed(2)} ∶ 1</b>
          </span>
        </div>
      </div>
      <div
        className="spectrum-grid"
        role="radiogroup"
        aria-label="팔레트 색상"
        onKeyDown={(event) => {
          const move = (
            {
              ArrowUp: -levels.length,
              ArrowDown: levels.length,
              ArrowLeft: -1,
              ArrowRight: 1,
              Home: -position,
              End: levels.length * swatches.length - position - 1,
            } as Record<string, number>
          )[event.key];
          if (move === undefined) return;
          event.preventDefault();
          const next = Math.min(
            levels.length * swatches.length - 1,
            Math.max(0, position + move),
          );
          choose(next);
          const button = event.currentTarget.querySelectorAll("button")[next];
          button.focus({ preventScroll: true });
          const bar = event.currentTarget.previousElementSibling;
          const y = button.getBoundingClientRect();
          if (
            y.top < (bar?.getBoundingClientRect().bottom ?? 0) + 8 ||
            y.bottom > window.innerHeight - 8
          )
            button.scrollIntoView({ block: "center" });
        }}
      >
        <div className="spectrum-row shades" aria-hidden="true">
          <span>색상</span>
          {levels.map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
        {swatches.map(([hue, scale], i) => (
          <div className="spectrum-row" key={hue}>
            <strong>{hue}</strong>
            {entries(scale).map(([shade, token], j) => {
              const index = i * levels.length + j,
                on = position === index,
                hex = token.$value.hex;
              const label = hue + " " + shade + " " + hex.toUpperCase();
              return (
                <button
                  type="button"
                  role="radio"
                  key={shade}
                  aria-label={label}
                  title={label}
                  aria-checked={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(index)}
                >
                  <svg height="100%" width="100%" aria-hidden>
                    <rect width="100%" height="100%" fill={hex} />
                  </svg>
                  {on && (
                    <Check
                      size={16}
                      strokeWidth={3}
                      aria-hidden
                      className={
                        navyContrast(light) >= 1.05 / (light + 0.05)
                          ? "on-light"
                          : "on-dark"
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
function Color() {
  const pairs = [
    ["ink", "canvas"],
    ["muted", "canvas"],
    ["onAction", "action"],
    ["info", "infoSoft"],
    ["danger", "dangerSoft"],
    ["success", "successSoft"],
    ["warning", "warningSoft"],
  ] as const;
  return (
    <Chapter
      id="color"
      intro="제품과 차트에 쓸 12개 색상 계열입니다. 색을 선택하면 HEX 값과 글자 명암비를 확인하고 CSS 변수를 복사할 수 있습니다."
    >
      <h3>상태를 전달하는 색</h3>
      <p>
        일반 동작과 선택은 네이비와 쿨그레이로 유지합니다. 아래는 파일 업로드의
        네 가지 상황입니다. 오른쪽 위에서 테마를 바꾸면 같은 역할이 다른 밝기로
        표시됩니다.
      </p>
      <StatusExamples />
      <p>
        기본색은 글자와 아이콘에, Soft는 배경에, Line은 구분선에 씁니다. 오류가
        난 입력창에는 선명한 danger 선과 수정 방법을 함께 표시합니다.
      </p>
      <h3>분류와 데이터에 쓰는 원색</h3>
      <Spectrum />
      <p className="rule-text">
        명암비는 흰색과 라이트 테마의 본문색({navyHex.toUpperCase()})으로
        계산합니다. 50~100은 옅은 배경, 200~400은 그래프 면과 구분선, 500~900은
        강조 요소에 적합합니다. 글자를 올릴 때는 실제 배경과의 명암비를
        확인하세요. 팔레트 값은 테마를 바꿔도 유지됩니다.
      </p>
      <h3>화면 역할별 색상</h3>
      <p>
        가장 어두운 색은 블랙에 가까운 다크네이비(
        {t.color.dark.canvas.$value.hex.toUpperCase()})입니다. 회색은 쿨그레이를
        사용합니다. 그림자와 팝업 뒤 배경에도 네이비에 투명도를 적용합니다.
        성공과 오류에는 아이콘과 설명을 함께 표시하세요.
      </p>
      <div className="palette">
        <div className="tone-head">
          <span>역할</span>
          <span>라이트</span>
          <span>다크</span>
        </div>
        {entries(t.color.light).map(([k, v]) => (
          <div key={k} className="tone-row">
            <div>
              <Token name={k} />
              <span>{v.$description}</span>
            </div>
            {(["light", "dark"] as const).map((mode) => {
              const hex = t.color[mode][k].$value.hex;
              return (
                <div className="tone" key={mode}>
                  <svg aria-hidden width="40" height="40">
                    <rect width="100%" height="100%" fill={hex} />
                  </svg>
                  <code>{hex.toUpperCase()}</code>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <h3>글자와 배경의 명암비</h3>
      <div className="contrast-list">
        {pairs.map(([fg, bg]) => (
          <div key={fg}>
            <strong>
              {kebab(fg)} / {kebab(bg)}
            </strong>
            {(["light", "dark"] as const).map((mode) => {
              const a = luminance(t.color[mode][fg].$value.hex),
                b = luminance(t.color[mode][bg].$value.hex);
              return (
                <span key={mode}>
                  {mode === "light" ? "라이트" : "다크"}{" "}
                  {((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(
                    1,
                  )}
                   ∶ 1
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </Chapter>
  );
}
export function Foundations({ motion }: { motion: ReactNode }) {
  return (
    <div className="foundations">
      <h1>Foundations</h1>
      <p className="lead">
        Roots의 화면과 컴포넌트에 쓰는 공통 규격입니다. 변수 이름을 누르면 CSS
        코드를 복사합니다.
      </p>
      <nav className="chapter-mobile" aria-label="파운데이션 목차">
        <FoundationLinks />
      </nav>
      <Spacing />
      <Chapter
        id="radius"
        intro="작은 요소에서 큰 면으로 갈수록 모서리를 넓게 둡니다. 화면 가장자리에 붙는 면은 직각으로 맞춥니다."
      >
        <h3>Concentric corners</h3>
        <p>
          같은 반경을 반복하면 두 원호의 중심이 어긋나 모서리에서 여백이
          두꺼워집니다. 안쪽 반경에서 여백만큼을 줄이면 곡선도 직선도 같은
          간격으로 이어집니다. 점은 각 원호의 중심입니다.
        </p>
        <CornerDemo />
        <p>
          간격에는 실제 테두리 두께까지 포함합니다. 여백이 반경보다 크면
          계산값은 0에서 멈춥니다. 가까이 맞닿지 않는 독립 버튼이나 원, 캡슐에는
          각 요소의 규격을 씁니다.{" "}
          <a href="https://developer.apple.com/documentation/swiftui/concentricrectangle">
            Apple의 동심원 기준 ↗
          </a>
        </p>
        <h3>Radius scale</h3>
        <div className="shape-grid">
          {entries(t.radius).map(([n, v]) => (
            <div key={n}>
              <div className="shape-stage">
                <div className="foundation-radius" data-value={n}>
                  {n}px
                </div>
              </div>
              <Token name={"radius-" + n} />
              <p>{v.$description}</p>
            </div>
          ))}
        </div>
        <p className="rule-text">
          <a href="#/Alert">경고창</a>의 바깥 모서리는 20px, 안쪽{" "}
          <a href="#/Button">기본 버튼</a>은 12px입니다. 999px는 높이에 맞춰
          양끝이 둥글어집니다.
        </p>
      </Chapter>
      <Color />
      <Chapter
        id="typography"
        intro="문서의 기본 서체는 Pretendard입니다. 제품에서는 상위 서체를 상속하고, 글자 크기와 행간을 한 쌍으로 지정합니다."
      >
        {t.typography.map(({ size, name, height, weight }) => (
          <div key={size} className="type-line">
            <span className="foundation-type" data-size={size}>
              {name}
            </span>
            <span>
              {size}px / {height}px · {weight}
            </span>
            <div>
              <Token name={"font-" + size} />
              <Token name={"height-" + height} />
            </div>
          </div>
        ))}
        <h3>행간</h3>
        <div className="token-grid">
          {Object.keys(t.height).map((n) => (
            <Token key={n} name={"height-" + n} />
          ))}
        </div>
        <h3>글자 굵기</h3>
        <div className="token-grid">
          {Object.keys(t.weight).map((n) => (
            <div key={n}>
              <span className="foundation-weight" data-value={n}>
                가나다 Aa
              </span>
              <Token name={"weight-" + n} />
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter
        id="stroke"
        intro="선 두께는 여백과 별도로 관리합니다. 포커스는 2px 외곽선으로 표시하고 입력 오류에는 설명을 함께 제공합니다."
      >
        <div className="shape-grid">
          {entries(t.stroke).map(([n, v]) => (
            <div key={n}>
              <div className="shape-stage">
                <i className="foundation-stroke" data-value={n} />
              </div>
              <Token name={"stroke-" + n} />
              <p>{v.$description}</p>
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter
        id="elevation"
        intro="기본 화면은 경계선으로 구분하고, 겹쳐진 표면에만 깊이를 줍니다. 배경 가림막은 사용자의 결정을 기다리는 모달에 사용합니다."
      >
        <div className="shape-grid">
          {entries(t.effects).map(([name, v], i) => (
            <div key={name}>
              <div className="shape-stage">
                <div className={"depth " + name}>
                  {["선택 영역", "카드", "팝오버", "가림막", "포커스"][i]}
                </div>
              </div>
              <Token name={name} />
              <p>
                {name === "focusHalo" ? "외곽선과 반투명 테두리" : v.$value}
              </p>
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter
        id="layout"
        intro="문서의 본문 너비와 버튼 높이입니다. 긴 문구는 줄을 바꾸고 높이를 늘립니다. 화면을 비율로 나눌 때 발생하는 소수점은 브라우저가 계산합니다."
      >
        <div className="size-grid">
          {entries(t.control).map(([name, v]) => (
            <div key={name}>
              <Button size={name} onClick={() => (location.hash = "#/Button")}>
                {v.$value.value}px
              </Button>
              <Token name={"control-" + name} />
            </div>
          ))}
        </div>
        {entries(t.layout).map(([name, v], i) => (
          <div className="layout-row" key={name}>
            <strong>
              {
                [
                  "상단 메뉴",
                  "모바일 메뉴",
                  "왼쪽 목차",
                  "좁은 목차",
                  "최대 본문",
                  "읽기 영역",
                  "경고창과 예제",
                  "좁은 예제",
                  "바텀 시트",
                ][i]
              }
            </strong>
            <span>{v.$value.value}px</span>
            <Token name={"layout-" + kebab(name)} />
          </div>
        ))}
        <p className="rule-text">
          960px 이하에서는 목차를 메뉴로 옮깁니다. 700px 이하에서는 페이지의
          좌우 여백을 20px, 360px 이하에서는 16px로 줄입니다.
        </p>
      </Chapter>
      <Chapter
        id="motion"
        intro="입력과 포커스는 즉시 반영하고 변한 속성만 움직입니다. 기기의 동작 줄이기 설정을 따릅니다."
      >
        {motion}
        {entries(t.motion).map(([key, v]) => (
          <div className="time-line" key={key}>
            <strong>
              {
                {
                  feedback: "상태 전환",
                  layout: "크기와 위치",
                  spin: "로딩 회전",
                }[key]
              }{" "}
              {key === "spin" && <Loading size={16} showLabel={false} />}
            </strong>
            <span>
              {v.duration.$value.value}ms · {v.easing.$value}
            </span>
            <div>
              <Token name={"duration-" + key} />
              <Token name={"ease-" + key} />
            </div>
          </div>
        ))}
      </Chapter>
      <div className="links">
        <a href="./tokens.json" download>
          <Download size={16} /> 토큰 JSON
        </a>
        <a href="./tokens.css" download>
          <Download size={16} /> CSS 변수
        </a>
      </div>
    </div>
  );
}
