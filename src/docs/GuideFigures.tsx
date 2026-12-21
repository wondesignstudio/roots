import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, XCircle, MousePointer2 } from "lucide-react";
import {
  Button,
  Checkbox,
  Radio,
  Switch,
  TextField,
  Notice,
  Stack,
} from "../kit";
import type { Item } from "./data";
import t from "../../public/tokens.json";

// Locators refer to the actual controls, in the same order as the legend.
const anchors: Record<string, string[]> = {
  Button: ["[data-slot=leading]", "span:nth-child(2)", ":scope"],
  Checkbox: ["span:first-of-type", "span:last-of-type"],
  Radio: ["span:first-of-type", "span:last-of-type", "span:last-of-type"],
  Switch: ["span", "span"],
  Badge: [":scope", "i"],
  Select: ["select", "svg"],
  SearchField: ["svg", "input", "button"],
  FormField: ["label", "input", "small"],
  Notice: [
    "svg",
    ".roots-notice-body > div",
    ".roots-notice-body button",
    ":scope > button",
  ],
  Card: [".roots-thumb", ".roots-badge", "strong", "small"],
  ListCard: [".roots-thumb", "strong", "small"],
  ListCell: ["svg", "strong", "small", "svg:last-child"],
  ActionArea: ["button:last-child", "button:first-child"],
  Accordion: ["button", "svg"],
  SectionHeader: ["h2", "small", "button"],
  Table: ["caption", "thead", "tbody"],
  Thumbnail: [":scope", "svg"],
  AvatarGroup: [".roots-avatar", "span:last-child"],
  Snackbar: [":scope > span", "button", "button:last-child"],
  TextArea: ["textarea", "small"],
  TopNavigation: ["button", "strong", "button:last-child"],
  Alert: [
    "strong",
    ".roots-modal-body>div:nth-child(2)",
    ".roots-actions button",
    ".roots-actions button:last-child",
  ],
  Popup: [
    "strong",
    ".roots-modal-body>div:nth-child(2)",
    ".roots-actions button:last-child",
    ".roots-actions button",
  ],
  BottomSheet: [
    "strong",
    ".roots-modal-body>div:nth-child(2)",
    ".roots-actions button",
    ".roots-top button",
  ],
  FallbackView: ["strong", "small", "button"],
  SettingRow: ["strong", "small", ".roots-switch"],
  SettingsPage: ["h2", ".roots-flow", "button"],
  SettingsLayout: ["h2", ".roots-row", "button"],
  Menu: ["button", ".roots-fly", ".roots-fly button"],
  Popover: ["button", "strong", ".roots-fly"],
  Tooltip: ["button", ".roots-tip"],
  Autocomplete: ["input", ".roots-fly"],
  PasswordField: ["input", "button"],
  RadioGroup: ["strong", "label", "input:checked"],
  CheckboxGroup: ["strong", "label", "input:checked"],
  DateRangePicker: ["label", "label:last-child"],
  Breadcrumb: ["li", "svg", "li:last-child"],
  Calendar: [".roots-month-head", ".roots-days", "button[aria-selected=true]"],
  DataGrid: ["thead", "tbody tr", "td", ".roots-paging"],
  Carousel: [".roots-slides", "button", ".roots-counter"],
  GoogleSignInButton: [
    ".roots-google-g",
    ".roots-google span:last-child",
    ".roots-google",
  ],
  MapMarker: [".roots-marker", ".roots-marker:last-child"],
  TagInput: ["input", ".roots-tag-box", "button"],
  Tabs: [
    "[role=tablist]",
    "[aria-selected=true]",
    "[role=tabpanel]:not([hidden])",
  ],
};
function Art({
  height,
  children,
  kind = "",
}: {
  height: number;
  children: ReactNode;
  kind?: string;
}) {
  return (
    <div className={"guide-art " + kind} inert aria-hidden>
      <svg viewBox={"0 0 712 " + height} width="100%" />
      {children}
    </div>
  );
}
function phone(name: string) {
  if (name === "Checkbox" || name === "Radio") {
    const C = name === "Checkbox" ? Checkbox : Radio;
    return (
      <div className="guide-device">
        <div>
          {[true, true, false].map((on, k) => (
            <C
              key={k}
              name={"cover" + k}
              label={name}
              defaultChecked={on}
              disabled={k === 1}
            />
          ))}
        </div>
      </div>
    );
  }
  return null;
}
// The illustrations are read-only snapshots. Keep only visual state, never duplicate
// interactive controls in the tab order, form data, IDs or live announcements.
function useReplica(item: Item) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const source = document.querySelector(".play .instance"),
      stage = ref.current;
    if (!source || !stage) return;
    const copy = source.cloneNode(true) as HTMLElement;
    copy.removeAttribute("class");
    for (const element of copy.querySelectorAll("*")) {
      for (const attr of [
        "name",
        "id",
        "for",
        "form",
        "autofocus",
        "href",
        "aria-controls",
        "aria-labelledby",
        "aria-describedby",
        "aria-live",
        "aria-owns",
        "aria-activedescendant",
        "tabindex",
      ])
        element.removeAttribute(attr);
      if (!element.matches('[role="tablist"],[role="tabpanel"],[role="tab"]'))
        element.removeAttribute("role");
    }
    copy
      .querySelectorAll("input")
      .forEach((input) => (input.autocomplete = "off"));
    copy.querySelectorAll("dialog").forEach((el) => el.remove());
    stage.replaceChildren(...copy.childNodes);
  }, [item]);
  return ref;
}
export function Cover({ item }: { item: Item }) {
  const ref = useReplica(item);
  return (
    <Art kind="guide-cover" height={304}>
      <div className="guide-paper paper-cover">
        <div className="guide-cover-scene">
          {phone(item.name) ?? (
            <div className="guide-device">
              <div ref={ref} className="replica" />
            </div>
          )}
        </div>
      </div>
    </Art>
  );
}
type Spot = { x: number; y: number; endX: number; endY: number };
export function Anatomy({ item }: { item: Item }) {
  const ref = useReplica(item),
    parts = item.design.parts;
  const [layout, set] = useState<{ height: number; spots: Spot[] }>({
    height: 244,
    spots: [],
  });
  useLayoutEffect(() => {
    const stage = ref.current!;
    const target = stage.firstElementChild;
    if (!target) return;
    const measure = () => {
      const bounds = stage.getBoundingClientRect();
      if (!bounds.width) return;
      const ratio = 360 / bounds.width;
      const h = Math.ceil(stage.offsetHeight / 4) * 4;
      const height = Math.max(244, h + 128);
      const center = height / 2;
      const visible = Array.from(target.children).filter(
        (c) => c.getBoundingClientRect().width > 4,
      );
      const spots = parts
        .map((part, k) => {
          const selector = anchors[item.name]?.[k];
          const piece =
            (selector === ":scope"
              ? target
              : selector
                ? target.querySelector(selector)
                : visible[k]) || target;
          const r = piece.getBoundingClientRect();
          const box = r.width > 0 ? r : target.getBoundingClientRect();
          const left = 176 + (box.left - bounds.left) * ratio,
            right = 176 + (box.right - bounds.left) * ratio;
          const top = 64 + (box.top - bounds.top) * ratio,
            bottom = 64 + (box.bottom - bounds.top) * ratio;
          const x = (left + right) / 2,
            y = (top + bottom) / 2;
          const side = k % 2 === 0 ? -1 : 1;
          const horizontal = (sign: number, at: number, dy = y) => ({
            x: sign < 0 ? 100 : 612,
            y: dy,
            endX: at,
            endY: dy,
          });
          const vertical = (above: boolean, at: number, dy: number) => ({
            x: at,
            y: above ? 28 : height - 28,
            endX: at,
            endY: dy,
          });
          const leftOf = () => horizontal(-1, left - 6);
          const rightOf = () => horizontal(1, right + 6);
          const fromTop = () => vertical(true, x, top - 5);
          const fromBottom = () => vertical(false, x, bottom + 5);
          if (item.name === "Card")
            return [leftOf, rightOf, leftOf, rightOf][k]();
          if (item.name === "ListCard") return [leftOf, rightOf, rightOf][k]();
          if (item.name === "Notice")
            return [leftOf, fromTop, leftOf, rightOf][k]();
          if (item.name === "FormField" || item.name === "SettingsLayout")
            return [leftOf, rightOf, leftOf][k]();
          if (item.name === "Snackbar") return [leftOf, fromTop, rightOf][k]();
          if (item.name === "SearchField")
            return [leftOf, fromTop, rightOf][k]();
          if (item.name === "SettingRow") return [leftOf, leftOf, rightOf][k]();
          if (item.name === "ActionArea")
            return [rightOf, leftOf, fromBottom][k]();
          if (item.name === "Switch")
            return k === 0 ? leftOf() : horizontal(1, 374, center);
          if (item.name === "Radio" && k === 1)
            return vertical(false, 356 - ((right - left) / 2 + 4), center + 16);
          if (item.name === "Radio" && k === 2) return rightOf();
          if (item.name === "Badge")
            return k === 0 ? fromTop() : k === 1 ? leftOf() : rightOf();
          if (
            item.name === "TextField" ||
            item.name === "Select" ||
            item.name === "PasswordField"
          )
            return [leftOf, rightOf, fromTop][k]();
          if (item.name === "Progress" || item.name === "Slider")
            return k === 0
              ? leftOf()
              : k === 1
                ? vertical(false, 356, center + 10)
                : rightOf();
          if (
            item.name === "Alert" ||
            item.name === "Popup" ||
            item.name === "BottomSheet"
          )
            return [
              leftOf,
              leftOf,
              item.name === "Alert" ? leftOf : rightOf,
              item.name === "Alert" ? rightOf : fromTop,
            ][k]();
          if (
            item.name === "GoogleSignInButton" ||
            item.name === "TopNavigation"
          )
            return [leftOf, fromTop, rightOf][k]();
          if (item.name === "ListCell")
            return [leftOf, fromTop, fromBottom, rightOf][k]();
          if (item.name === "MapMarker")
            return [leftOf, rightOf, fromBottom][k]();
          if (item.name === "CheckMark" || item.name === "TextButton")
            return k === 0 ? leftOf() : rightOf();
          if (
            item.name === "IconButton" ||
            item.name === "Chip" ||
            item.name === "Avatar" ||
            item.name === "PageCounter"
          )
            return [leftOf, rightOf, fromBottom][k]();
          if (parts.length === 3 && (!selector || piece === target))
            return [leftOf, rightOf, fromBottom][k]();

          if (item.name === "Button" && k === 1)
            return { x: 356, y: center - 96, endX: 356, endY: center - 24 };
          if (item.name === "Button" && k === 2)
            return { x: 356, y: center + 96, endX: 356, endY: center + 24 };

          if (item.name === "Checkbox" || item.name === "Radio")
            return {
              x: 356 + side * 164,
              y: center,
              endX: side < 0 ? left - 8 : right + 8,
              endY: center,
            };
          if (item.name === "Button" && k === 0)
            return { x: 200, y: center, endX: x - 8, endY: center };
          const edge = side < 0 ? left - 6 : right + 6;
          const labelY =
            parts.length <= 2
              ? y
              : parts.length === 3 && k === 1
                ? center
                : center +
                  (Math.floor(k / 2) - (Math.ceil(parts.length / 2) - 1) / 2) *
                    Math.min(h + 12, 116);
          return { x: side < 0 ? 104 : 608, y: labelY, endX: edge, endY: y };
        })
        .map((o) => ({
          x: Math.round(o.x),
          y: Math.round(o.y),
          endX: Math.round(o.endX),
          endY: Math.round(o.endY),
        }));
      set({ height, spots });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [item, parts]);
  return (
    <>
      <h2 id="anatomy" tabIndex={-1}>
        Anatomy
      </h2>
      <Art height={layout.height} kind="art-anatomy">
        <div className="guide-paper paper-anatomy">
          <div ref={ref} className="replica diagram-object" />
        </div>
        <svg
          className="diagram-lines"
          viewBox={"0 0 712 " + layout.height}
          width="100%"
        >
          {layout.spots.map(({ x, y, endX, endY }, k) => (
            <g key={k} className="anatomy-pin">
              <path d={`M${x} ${y} L${endX} ${endY}`} />
              <circle cx={endX} cy={endY} r={3} />
              <circle cx={x} cy={y} r={12} />
              <text x={x} y={y + 5} textAnchor="middle">
                {k + 1}
              </text>
            </g>
          ))}
        </svg>
      </Art>
      <ol className="legend">
        {parts.map((part, k) => (
          <li key={part}>
            {k + 1}. {part}
          </li>
        ))}
      </ol>
    </>
  );
}
const rows = ["Normal", "Hovered", "Pressed", "Disabled"];
export function StateGrid({ name }: { name: string }) {
  const choice = name === "Checkbox" || name === "Radio",
    button = name === "Button";
  const headings = button
    ? ["Fill", "Outline", "Soft", "Ghost", "Danger"]
    : choice
      ? [
          "Unchecked",
          "Checked",
          ...(name === "Checkbox" ? ["Indeterminate"] : []),
        ]
      : ["Off", "On"];
  return (
    <Art height={348}>
      <div className="guide-paper paper-matrix">
        <table className="state-grid">
          <thead>
            <tr>
              <th />
              {headings.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, j) => (
              <tr key={row} data-state={row}>
                <th>{row}</th>
                {headings.map((h, k) => (
                  <td key={h}>
                    {button ? (
                      <Button
                        size="small"
                        variant={
                          k === 1
                            ? "outline"
                            : k === 2
                              ? "soft"
                              : k === 3
                                ? "ghost"
                                : "fill"
                        }
                        tone={k === 4 ? "danger" : "primary"}
                        disabled={j === 3}
                      >
                        {row}
                      </Button>
                    ) : name === "Checkbox" ? (
                      <Checkbox
                        label="Checkbox"
                        disabled={j === 3}
                        defaultChecked={k === 1}
                        indeterminate={k === 2}
                      />
                    ) : name === "Radio" ? (
                      <Radio
                        name={"matrix-" + j + "-" + k}
                        label="Radio"
                        disabled={j === 3}
                        defaultChecked={k === 1}
                      />
                    ) : (
                      <Switch
                        label="설정"
                        disabled={j === 3}
                        defaultChecked={k === 1}
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Art>
  );
}
export function HitGrid() {
  return (
    <Art height={244}>
      <div className="guide-paper paper-click">
        <div className="hit-rows">
          {[true, false].map((full) => (
            <div key={String(full)}>
              <span>{full ? "Cell" : "Input"}</span>
              <b />
              <div>
                <Checkbox stretch={full} label="Checkbox" />
                <MousePointer2 size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Art>
  );
}
export function GapGrid() {
  return (
    <Art height={296}>
      <div className="guide-paper paper-spacing">
        <div className="spacing-demo">
          {([8, 12] as const).map((gap) => (
            <div key={gap}>
              <strong>{gap}px</strong>
              <Stack gap={gap} direction="column">
                {["이용약관 동의", "개인정보 처리 동의", "새 소식 받기"].map(
                  (x) => (
                    <Checkbox key={x} label={x} defaultChecked />
                  ),
                )}
              </Stack>
            </div>
          ))}
        </div>
      </div>
    </Art>
  );
}
export function Hierarchy({ name }: { name: string }) {
  if (name === "Checkbox")
    return (
      <div className="level-list" inert>
        <div>
          <Checkbox bold label="Medium" defaultChecked />
          <span>전체 선택처럼 하위 항목을 한꺼번에 바꾸는 기준</span>
        </div>
        <div>
          <Checkbox scale="small" label="Small" defaultChecked />
          <span>이메일, 문자 등 개별 수신 방법을 고르는 하위 항목</span>
        </div>
      </div>
    );
  if (name === "Button")
    return (
      <div className="level-list" inert>
        {(["fill", "outline", "soft", "ghost"] as const).map((v, k) => (
          <div key={v}>
            <Button size="medium" variant={v}>
              {["결제하기", "미리보기", "임시 저장", "닫기"][k]}
            </Button>
            <span>
              {
                [
                  "다음 단계로 이어지는 대표 행동",
                  "주요 행동 전에 결과를 확인하는 선택",
                  "나중에 다시 이어갈 수 있는 보조 행동",
                  "작업 흐름을 벗어나거나 종료하는 행동",
                ][k]
              }
            </span>
          </div>
        ))}
      </div>
    );
  return null;
}
export function Usage({ item }: { item: Item }) {
  const demo = (good: boolean) => {
    switch (item.name) {
      case "Checkbox":
        return (
          <Stack direction="column" gap={12}>
            <Checkbox
              label="필수 약관에 모두 동의"
              bold
              stretch
              defaultChecked={!good}
            />
            <Checkbox
              label="서비스 이용약관 동의"
              scale="small"
              stretch
              defaultChecked={!good}
            />
            <Checkbox
              label="개인정보 수집 동의"
              scale="small"
              stretch
              defaultChecked={!good}
            />
            <Button block disabled={good}>
              가입하기
            </Button>
          </Stack>
        );
      case "Button":
      case "ActionArea":
        return (
          <Stack direction="column" gap={12}>
            <Button block>주문하기</Button>
            <Button block variant={good ? "outline" : "fill"}>
              장바구니로 돌아가기
            </Button>
          </Stack>
        );
      case "TextField":
      case "FormField":
        return (
          <Stack direction="column" gap={8}>
            {good && <strong>이메일</strong>}
            <TextField
              defaultValue="team@example.com"
              label="이메일"
              placeholder="이메일"
            />
          </Stack>
        );
      case "Notice":
        return (
          <Notice tone="danger">
            {good
              ? "저장하지 못했어요. 연결을 확인하고 다시 시도해 주세요."
              : "문제가 발생했어요."}
          </Notice>
        );
      default:
        return null;
    }
  };
  return (
    <>
      {[true, false].map((good) => {
        const scene = demo(good);
        return (
          <div key={String(good)} className="practice">
            {scene && (
              <Art
                height={scene && item.name === "Checkbox" ? 348 : 236}
                kind="usage-art"
              >
                <div className="guide-paper paper-practice">
                  <div className="practice-screen">{scene}</div>
                </div>
              </Art>
            )}
            <strong>
              {good ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
              {good ? "Do" : "Don’t"}
            </strong>
            <p>
              {item.name === "Notice"
                ? good
                  ? "실패 원인과 해결 방법을 함께 제시하세요."
                  : "원인을 알 수 없는 한 문장만 남기지 마세요."
                : good
                  ? item.usage
                  : item.avoid}
            </p>
          </div>
        );
      })}
    </>
  );
}
export function CornerDemo({
  initial = "card",
}: {
  initial?: keyof typeof t.corners;
}) {
  const [choice, choose] = useState(initial);
  const { outer, inset, inner } = t.corners[choice];
  return (
    <div className="corner-demo">
      <div className="corner-select">
        {Object.entries(t.corners).map(([key, pair]) => (
          <Button
            key={key}
            size="small"
            variant={key === choice ? "fill" : "soft"}
            aria-pressed={key === choice}
            onClick={() => choose(key as keyof typeof t.corners)}
          >
            {pair.outer} − {pair.inset}
          </Button>
        ))}
      </div>
      <div className="curve-comparison">
        {[true, false].map((good) => {
          const r = good ? inner : outer;
          return (
            <div key={String(good)}>
              <svg viewBox="0 0 296 296" width="100%" aria-hidden>
                <g transform="translate(32 28) scale(2)">
                  <rect
                    width="116"
                    height="116"
                    rx={outer}
                    className="curve-outer"
                  />
                  <rect
                    x={inset}
                    y={inset}
                    width={116 - 2 * inset}
                    height={116 - 2 * inset}
                    rx={r}
                    className="curve-inner"
                  />
                  <path
                    d={`M0 ${outer} H${outer} V0 M${inset} ${inset + r} H${inset + r} V${inset}`}
                  />
                  <circle cx={outer} cy={outer} r={2} />
                  <circle cx={inset + r} cy={inset + r} r={2} />
                </g>
              </svg>
              <strong>{good ? "같은 중심" : "같은 반경"}</strong>
              <span>
                바깥 {outer}px · 안쪽 {r}px
              </span>
            </div>
          );
        })}
      </div>
      <p>
        바깥 반경 {outer}px − 안쪽 여백 {inset}px = 안쪽 반경{" "}
        <strong>{inner}px</strong>
      </p>
    </div>
  );
}
