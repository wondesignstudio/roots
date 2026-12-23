import { Anatomy, Cover, Usage } from "./GuideFigures";
import { MetricStates } from "./MetricStates";
import { InlineExample } from "../kit/preview";
import {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  Boxes,
  Copy,
  Link2,
  Download,
  Check,
  Orbit,
  Layers,
  PanelsTopLeft,
  Files,
  RotateCcw,
  Maximize2,
  Minimize2,
} from "lucide-react";
import "pretendard/dist/web/variable/pretendardvariable.css";
import "../../public/tokens.css";
import "../kit/style.css";
import "../kit/patterns.css";
import "../kit/extras.css";
import "../kit/metrics.css";
import { Accordion, SideNavigation, Stack } from "../kit";
import "./site.css";
import { GuideRail, DesignGuide } from "./ComponentGuide";
import { Foundations, FoundationLinks, chapters } from "./Foundations";
import {
  items,
  layers,
  version,
  install,
  pages,
  match,
  slug,
  agentText,
  labels,
  categories,
  categoryNames,
  coverage,
  principles,
  type Item,
} from "./data";
import { Sample } from "./Samples";
import { Example, type Values } from "./example";
import { snippet } from "./code";
import tokens from "../../public/tokens.json";
import {
  Switch,
  Button,
  Select,
  TextField,
  TextArea,
  Tabs,
  SearchField,
  Slider,
  SegmentedControl,
  Link,
  SkipLink,
  Toast,
} from "../kit";
const layerIcons = [Orbit, Boxes, Layers, PanelsTopLeft, Files];
function useStored(key: string, initial: string) {
  const [v, set] = useState(() => {
    try {
      return localStorage.getItem("roots-" + key) || initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("roots-" + key, v);
    } catch {
      /* Keep the in-memory preference when storage is blocked. */
    }
  }, [key, v]);
  return [v, set] as const;
}
const Feedback = createContext<(m: string) => void>(() => {});
function CopyBox({ value, label = "복사" }: { value: string; label?: string }) {
  const notify = useContext(Feedback);
  return (
    <Button
      variant="ghost"
      size="small"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          notify("클립보드에 복사했어요.");
        } catch {
          notify("복사가 차단됐어요. 코드를 직접 선택해 주세요.");
        }
      }}
    >
      <Copy size={16} />
      {label}
    </Button>
  );
}
function Block({ value }: { value: string }) {
  return (
    <div className="code">
      <CopyBox value={value} />
      <pre>
        <code>{value}</code>
      </pre>
    </div>
  );
}
function Modal({
  title,
  close,
  children,
  drawer = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  drawer?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    el.querySelector("input")?.focus();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={drawer ? "drawer" : "search-dialog"}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <div className="modal-head">
          <strong>{title}</strong>
          <Button variant="ghost" aria-label="닫기" iconOnly onClick={close}>
            <X />
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Finder({ close }: { close: () => void }) {
  const [q, set] = useState("");
  const [active, choose] = useState(0);
  const results = [
    ...pages
      .map(([id, ko]) => ({ name: ko, layer: "문서", ko: id, url: "#/" + id }))
      .filter((x) => (x.name + x.ko).toLowerCase().includes(q.toLowerCase())),
    ...chapters
      .filter((c) =>
        (c.title + c.id + c.ko + "파운데이션")
          .toLowerCase()
          .includes(q.toLowerCase()),
      )
      .map((c) => ({
        name: c.title,
        ko: c.ko,
        layer: "파운데이션",
        url: "#/foundation/" + c.id,
      })),
    ...items.filter((i) => match(i, q)),
  ];
  useEffect(() => {
    document
      .getElementById("res" + active)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);
  return (
    <Modal title="문서 검색" close={close}>
      <div className="find">
        <SearchField
          label="문서 검색"
          placeholder="컴포넌트 이름이나 기능 검색"
          value={q}
          onSearch={(value) => {
            set(value);
            choose(0);
          }}
          onKeyDown={(e) => {
            if (!results.length || e.nativeEvent.isComposing) return;
            if (e.key === "Enter") {
              location.hash = results[active].url;
              close();
            }
            if (["ArrowDown", "ArrowUp"].includes(e.key)) {
              e.preventDefault();
              choose(
                (active + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
                  results.length,
              );
            }
          }}
        />
      </div>
      <div className="results">
        {results.map((x, i) => (
          <a
            key={x.name}
            id={"res" + i}
            href={x.url}
            onClick={close}
            data-on={i === active}
          >
            <span>{x.name}</span>
            {x.ko}
            <ChevronRight size={16} />
          </a>
        ))}
        {!results.length && (
          <p>검색 결과가 없어요. ‘버튼’이나 ‘저장’을 검색해 보세요.</p>
        )}
      </div>
    </Modal>
  );
}
function Side({
  route,
  close,
  reset,
}: {
  route: string;
  close: () => void;
  reset: () => void;
}) {
  const [by, mode] = useStored("side-sort", "기능별");
  const atomic = by === "아토믹";
  const groups = atomic ? layers : categories;
  useEffect(() => {
    const current = items.find((x) => x.name === route);
    if (!current) return;
    const frame = requestAnimationFrame(() =>
      document
        .querySelector("aside .sidenav a[aria-current]")
        ?.scrollIntoView({ block: "nearest" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [atomic, route]);
  return (
    <nav
      className="sidenav"
      aria-label={route === "foundation" ? "파운데이션 목차" : "컴포넌트 목록"}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) close();
      }}
    >
      <div className="moblinks">
        {pages.map(([id, ko]) => (
          <a key={id} href={"#/" + id}>
            {ko}
          </a>
        ))}
      </div>
      {route === "foundation" ? (
        <FoundationLinks close={close} />
      ) : (
        <>
          <a
            className="all"
            onClick={reset}
            aria-current={route === "components" ? "page" : undefined}
            href="#/components"
          >
            <LayoutGrid size={18} />
            전체 컴포넌트
          </a>
          <div className="sort">
            <SegmentedControl
              label="목차 정렬"
              items={["기능별", "아토믹"]}
              index={atomic ? 1 : 0}
              onIndexChange={(n) => mode(n ? "아토믹" : "기능별")}
            />
          </div>
          <SideNavigation
            label="분류"
            embedded
            current={"#/" + route}
            groups={groups.map((l, k) => {
              const Icon = layerIcons[k % layerIcons.length];
              return {
                title: atomic ? l : categoryNames[l],
                icon: <Icon size={18} aria-hidden />,
                links: items
                  .filter((i) => (atomic ? i.layer : i.category) === l)
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((i) => ({ href: i.url, label: i.name })),
              };
            })}
          />
        </>
      )}
    </nav>
  );
}
function Gallery({
  filter,
  change,
  category,
  chooseCategory,
}: {
  filter: string;
  change: (v: string) => void;
  category: string;
  chooseCategory: (v: string) => void;
}) {
  const [view, layout] = useStored("view", "grid");

  const byCategory = items.filter(
    (x) => category === "전체" || x.category === category,
  );
  const group = byCategory.filter(
    (x) => filter === "전체" || filter === x.layer,
  );
  return (
    <>
      <h1>Components</h1>
      <p className="lead">
        {items.length}개 컴포넌트를 기능과 아토믹 단계별로 살펴보세요.
      </p>
      <div className="bar">
        <div className="filters">
          {["전체", ...layers].map((l) => (
            <Button
              variant="ghost"
              key={l}
              aria-pressed={l === filter}
              onClick={() => change(l)}
            >
              {l}
              {l === "전체" && <span>{byCategory.length}</span>}
            </Button>
          ))}
        </div>
        <div className="gallery-tools">
          <Select
            compact
            label="기능별 필터"
            value={category}
            options={[
              { value: "전체", label: "모든 기능" },
              ...categories.map((c) => ({
                value: c,
                label:
                  categoryNames[c] +
                  " · " +
                  items.filter((i) => i.category === c).length,
              })),
            ]}
            onChange={(e) => {
              chooseCategory(e.target.value);
              change("전체");
            }}
          />
          <div className="views">
            <Button
              variant="ghost"
              iconOnly
              size="small"
              aria-label="그리드 보기"
              aria-pressed={view === "grid"}
              onClick={() => layout("grid")}
            >
              <LayoutGrid size={18} />
            </Button>
            <Button
              variant="ghost"
              iconOnly
              size="small"
              aria-label="목록 보기"
              aria-pressed={view === "list"}
              onClick={() => layout("list")}
            >
              <List size={20} />
            </Button>
          </div>
        </div>
      </div>
      {!group.length && (
        <div className="no-match">
          선택한 분류에 해당하는 항목이 없어요.
          <Button
            variant="soft"
            onClick={() => {
              chooseCategory("전체");
              change("전체");
            }}
          >
            필터 초기화
          </Button>
        </div>
      )}
      <div className={"gallery " + view}>
        {group.map((i) => (
          <article key={i.name}>
            <Sample name={i.name} />
            <div className="caption">
              <div>
                <h2>
                  <a href={i.url}>{i.name}</a>
                </h2>
                <small>
                  {i.layer} · {categoryNames[i.category]}
                </small>
              </div>
              {view === "list" && <p>{i.description}</p>}
              <ArrowUpRight size={20} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
const words: Record<string, string> = {
  scale: "크기",
  stretch: "행 전체 선택",
  bold: "굵게",
  indeterminate: "일부 선택",
  markerCount: "묶음 수",
  atMaxZoom: "최대 확대",
  chartMode: "막대 방향",
  days: "표시 일수",
  metric: "지표",
  loginResult: "연결 결과",
  brand: "서비스 이름",
  loop: "순환 이동",
  mondayFirst: "월요일 시작",
  selectable: "행 선택",
  editable: "행 편집",
  pageSize: "페이지당 행",
  current: "현재 경로",
  required: "필수 입력",
  newTab: "새 탭에서 열기",
  decorative: "장식용",
  multiple: "다중 선택",
  primary: "주요 행동",
  secondary: "보조 행동",
  vertical: "세로 배치",
  open: "펼치기",
  selected: "선택",
  limit: "표시 인원",
  duration: "시간",
  level: "제목 단계",
  actionLabel: "행동 이름",
  dismissible: "닫기 허용",
  badge: "배지 문구",
  ratio: "화면 비율",
  caption: "표 제목",
  sortable: "정렬 허용",
  alt: "대체 텍스트",
  count: "개수",
  message: "메시지",
  showLabel: "문구 표시",
  lines: "줄 수",
  rows: "줄 수",
  avatar: "아바타",
  index: "선택 위치",
  step: "현재 단계",
  page: "현재 페이지",
  back: "뒤로 가기",
  confirmLabel: "확인 문구",
  cancelLabel: "취소 문구",
  placement: "위치",
  direction: "방향",
  padding: "안쪽 여백",
  gap: "요소 간격",
  label: "이름",
  children: "문구",
  variant: "스타일",
  size: "크기",
  tone: "의미",
  icon: "아이콘",
  defaultChecked: "선택",
  disabled: "비활성화",
  block: "너비 채우기",
  loading: "로딩",
  placeholder: "입력 안내",
  invalid: "오류 표시",
  defaultValue: "값",
  type: "유형",
  initial: "선택한 탭",
  value: "값",
  name: "이름",
  error: "오류 문구",
  description: "설명",
  dot: "상태 점",
  title: "제목",
};
function Detail({ i, section }: { i: Item; section: string }) {
  const [values, set] = useState<Values>(i.props),
    [tab, select] = useState(0),
    [fail, test] = useState(false),
    [cycle, reset] = useState(0),
    [narrow, width] = useState(false);
  const notify = useContext(Feedback);
  const inline = [
    "Alert",
    "Popup",
    "BottomSheet",
    "Toast",
    "Snackbar",
    "Menu",
    "Popover",
    "Tooltip",
    "Autocomplete",
  ].includes(i.name);
  const controls = Object.entries(i.controls);
  const code = snippet(i, values);
  const updateValue = (key: string, value: Values[string]) =>
    set((prev) => ({ ...prev, [key]: value }));
  useEffect(() => {
    if (section) select(0);
  }, [section]);
  const tabs = ["디자인", "React", "AI 인계"];
  return (
    <>
      <div className="guide-layout" data-component={i.name}>
        <div className="guide-intro">
          <h1>{i.name}</h1>
          <p className="lead">
            {i.description}{" "}
            {i.name === "Checkbox"
              ? "여러 항목을 동시에 고르거나 선택을 해제할 수 있습니다. 상위 항목에는 하위 항목의 선택 여부에 따라 전체, 일부, 미선택을 표시합니다."
              : i.name === "Button"
                ? i.design.hierarchy
                : i.usage}
          </p>
          <Cover item={i} />
        </div>
        {tab === 0 && <GuideRail item={i} section={section} />}
        <div className="sections">
          <Tabs
            align="start"
            label="컴포넌트 문서"
            items={tabs}
            activeIndex={tab}
            onSelect={select}
            panels={[
              <div className="reading">
                <DesignGuide item={i} words={words} />
                <h2 id="example-usage" tabIndex={-1}>
                  How to use
                </h2>
                <Usage item={i} />
                {["MapMarker", "BarChart", "GoogleSignInButton"].includes(
                  i.name,
                ) && (
                  <div className="links">
                    <a
                      href={"./recipes.html#" + i.name}
                      target="_blank"
                      rel="noreferrer"
                    >
                      정적 HTML 예제 ↗
                    </a>
                    <a href="./roots-static.zip" download>
                      HTML·CSS 내려받기
                    </a>
                  </div>
                )}
                {inline && (
                  <p>
                    문서에서는 옵션을 편집하면서 모양을 확인할 수 있도록 펼친
                    상태로 표시합니다. React 탭에서 제품용 동작 코드를
                    확인하세요.
                  </p>
                )}
                {["Alert", "BottomSheet", "Popup"].includes(i.name) && (
                  <div className="links">
                    <a href="#/foundation/spacing">
                      {narrow ? "좌우 여백 16px" : "좌우 여백 24px"}
                    </a>
                    <a href="#/foundation/radius">모서리 20px</a>
                    <a href="#/foundation/color">배경 surface</a>
                    <a href="#/foundation/typography">제목 20 / 28px</a>
                  </div>
                )}

                <MetricStates name={i.name} />
                {i.reference && (
                  <p className="ref-name">Montage · {i.reference}</p>
                )}
                <h2 id="customize" tabIndex={-1}>
                  Customize
                </h2>
                <p>{i.design.customize}</p>
                <dl className="custom-map">
                  {Object.entries(i.controls).map(([key, control]) => (
                    <div key={key}>
                      <dt>{words[key] || key}</dt>
                      <dd>
                        <code>{key}</code>
                        {Array.isArray(control) &&
                          control.map((v) => (
                            <code key={v}>{v === "" ? "없음" : v}</code>
                          ))}
                      </dd>
                    </div>
                  ))}
                </dl>
                <h3>모션</h3>
                <p>
                  상태는 {tokens.motion.feedback.duration.$value.value}ms,
                  크기와 위치는 {tokens.motion.layout.duration.$value.value}ms에
                  걸쳐 변합니다.{" "}
                  <a href="#/foundation/motion">모션 예제 보기</a>
                </p>
                <h3 id="example-access" tabIndex={-1}>
                  접근성
                </h3>
                <p>{i.a11y}</p>
                <h3 id="example-related" tabIndex={-1}>
                  조합 관계
                </h3>
                <p>
                  {i.dependsOn.length
                    ? "이 예제에 사용한 컴포넌트"
                    : "다른 Roots 컴포넌트 없이 사용합니다."}
                </p>
                <div className="links">
                  {i.dependsOn.map((name) => (
                    <a key={name} href={"#/" + name}>
                      {name} ↗
                    </a>
                  ))}
                </div>
                {items.some((x) => x.dependsOn.includes(i.name)) && (
                  <>
                    <p>이 요소를 사용하는 예제</p>
                    <div className="links">
                      {items
                        .filter((x) => x.dependsOn.includes(i.name))
                        .map((x) => (
                          <a key={x.name} href={x.url}>
                            {x.name} ↗
                          </a>
                        ))}
                    </div>
                  </>
                )}
              </div>,
              <div className="reading">
                <h2>선택한 설정으로 사용하기</h2>
                <p>
                  위에서 조정한 초기 속성을 반영합니다. 실제 저장이나 검색은
                  제품 데이터와 연결하세요.
                </p>
                <Block value={code} />
                <h2>예제 속성</h2>
                {Object.entries(values).map(([k, v]) => (
                  <div className="prop" key={k}>
                    <code>{k}</code>
                    <span>{words[k] || k}</span>
                    <code>{JSON.stringify(v)}</code>
                  </div>
                ))}
                <p>전체 타입은 {i.source}에서 확인하세요.</p>
              </div>,
              <div className="reading">
                <h2>AI에 전달하기</h2>
                <Block
                  value={agentText({ ...i, props: values }) + "\n\n" + code}
                />
                <a href="./registry.json">전체 레지스트리 열기 ↗</a>
              </div>,
            ].map((panel, index) => (tab === index ? panel : null))}
          >
            {tab === 0 && (
              <div className="guide-start">
                <Anatomy item={i} />
                <h2 id="variants" tabIndex={-1}>
                  Variants
                </h2>
              </div>
            )}
            <section
              className="play"
              data-name={i.name}
              data-split={
                ![
                  "BarChart",
                  "DataGrid",
                  "WebHeader",
                  "Calendar",
                  "SettingsPage",
                  "MapMarker",
                  "Snackbar",
                  "Alert",
                  "Popup",
                  "BottomSheet",
                  "ActionArea",
                  "Table",
                  "NotificationSettings",
                  "DateRangePicker",
                  "FileUpload",
                ].includes(i.name) && !!controls.length
              }
            >
              <div className="tools">
                <span>{inline ? "미리보기" : "Playground"}</span>
                <Button
                  variant="ghost"
                  size="small"
                  aria-pressed={narrow}
                  onClick={() => width(!narrow)}
                >
                  {narrow ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                  {narrow ? "기본 너비" : "좁은 화면"}
                </Button>
                <Button
                  variant="ghost"
                  iconOnly
                  aria-label="예제 초기화"
                  onClick={() => {
                    set(i.props);
                    reset(cycle + 1);
                    test(false);
                    width(false);
                  }}
                >
                  <RotateCcw size={16} />
                </Button>
              </div>
              <div
                className="canvas"
                data-example={inline ? i.name : undefined}
              >
                <div
                  data-narrow={narrow}
                  className="instance"
                  data-wide={["WebHeader", "DataGrid", "BarChart"].includes(
                    i.name,
                  )}
                  key={cycle}
                  onClick={(e) => {
                    if (
                      i.name === "Button" &&
                      (e.target as HTMLElement).closest("button")
                    )
                      notify("버튼을 눌렀어요.");
                  }}
                >
                  <InlineExample.Provider value={inline}>
                    <Example
                      showDesign={() => select(0)}
                      notify={notify}
                      item={i}
                      values={values}
                      fail={fail}
                      update={updateValue}
                    />
                  </InlineExample.Provider>
                </div>
              </div>
              <div className="controls">
                {controls.map(([k, t]) => {
                  const update = (v: Values[string]) => updateValue(k, v);
                  // Derive the editor once from the example so typing never replaces the focused field.
                  const initial = i.props[k];
                  const length =
                    typeof initial === "string" && !Array.isArray(t)
                      ? initial.length
                      : 0;
                  const multiline =
                    (inline && k === "children") || length >= 14;
                  return (
                    <div
                      className="control"
                      key={k}
                      data-long={length >= 10 || multiline || undefined}
                    >
                      <label htmlFor={"ctl-" + k}>{words[k] || k}</label>
                      {(i.name === "Checkbox" || i.name === "Radio") &&
                      (Array.isArray(t) || t === true) &&
                      k !== "defaultChecked" &&
                      k !== "disabled" ? (
                        <div
                          className="guide-options"
                          role="radiogroup"
                          aria-label={words[k] || k}
                        >
                          {(Array.isArray(t) ? t : [false, true]).map(
                            (v, n) => (
                              <label key={String(v)}>
                                <input
                                  type="radio"
                                  name={"ctl-" + k}
                                  id={n === 0 ? "ctl-" + k : undefined}
                                  checked={values[k] === v}
                                  onChange={() => update(v)}
                                />
                                {String(v)}
                              </label>
                            ),
                          )}
                        </div>
                      ) : multiline ? (
                        <TextArea
                          rows={2}
                          label={words[k] || k}
                          id={"ctl-" + k}
                          value={String(values[k])}
                          onChange={(e) => update(e.target.value)}
                        />
                      ) : t === true ? (
                        <Switch
                          id={"ctl-" + k}
                          label={words[k]}
                          checked={!!values[k]}
                          onChange={(e) => update(e.target.checked)}
                        />
                      ) : Array.isArray(t) ? (
                        <Select
                          compact
                          label={words[k]}
                          id={"ctl-" + k}
                          value={String(values[k])}
                          options={t.map((x) => ({
                            label:
                              k === "ratio"
                                ? ((
                                    {
                                      wide: "16:9",
                                      landscape: "4:3",
                                      square: "1:1",
                                    } as Record<string, string>
                                  )[String(x)] ?? String(x))
                                : Array.isArray(values.items) &&
                                    typeof x === "number" &&
                                    ["index", "initial", "step"].includes(k)
                                  ? String(
                                      values.items[k === "step" ? x - 1 : x] ??
                                        x,
                                    )
                                  : x === ""
                                    ? "없음"
                                    : String(x),
                            value: String(x),
                          }))}
                          onChange={(e) => update(t[e.target.selectedIndex])}
                        />
                      ) : t === "range" ? (
                        <div className="range-control">
                          <Slider
                            label={words[k]}
                            id={"ctl-" + k}
                            value={Number(values[k])}
                            onChange={(e) => update(Number(e.target.value))}
                          />
                          <output htmlFor={"ctl-" + k}>
                            {String(values[k])}
                          </output>
                        </div>
                      ) : (
                        <TextField
                          compact
                          label={words[k]}
                          id={"ctl-" + k}
                          value={String(values[k])}
                          onChange={(e) => update(e.target.value)}
                        />
                      )}
                    </div>
                  );
                })}
                {["SettingsPage", "FileUpload"].includes(i.name) && (
                  <div className="control">
                    <label htmlFor="mock-fail">
                      {i.name === "FileUpload"
                        ? "전송 실패 재현"
                        : "저장 실패 재현"}
                    </label>
                    <Switch
                      label={
                        i.name === "FileUpload"
                          ? "전송 실패 재현"
                          : "저장 실패 재현"
                      }
                      id="mock-fail"
                      checked={fail}
                      onChange={(e) => test(e.target.checked)}
                    />
                  </div>
                )}
              </div>
            </section>
          </Tabs>
        </div>
      </div>
    </>
  );
}
function MotionDemo() {
  const [wide, toggle] = useState(false);
  return (
    <div className="motion-demo">
      <Button
        size="large"
        variant={wide ? "fill" : "outline"}
        block={wide}
        onClick={() => toggle(!wide)}
      >
        {wide ? "접어 보기" : "펼쳐 보기"}
      </Button>
    </div>
  );
}
const aiUrl =
  "https://raw.githubusercontent.com/wondesignstudio/roots/main/public/llms-full.txt";
const brief =
  aiUrl +
  "\n\n이 문서의 Roots 컴포넌트와 토큰으로 요청한 화면을 만들어 줘. 기존 브랜드와 동작을 유지해 줘. 사용자가 결정할 일을 먼저 정하고 화면을 덜어내는 7가지 원칙으로 검토해 줘. 모바일과 데스크톱에서 필수 정보와 다음 행동이 바로 보이는지 확인해 줘.";
function GuideActions() {
  const notify = useContext(Feedback);
  const [manual, setManual] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(aiUrl);
      setManual(false);
      setCopied(true);
      notify("AI용 링크를 복사했어요.");
    } catch {
      setCopied(false);
      setManual(true);
    }
  }
  return (
    <>
      <p className="lead">
        링크를 AI 채팅에 붙여넣고 만들 화면을 설명하세요. 컴포넌트{" "}
        {items.length}종의 예제와 디자인 규격을 한 번에 전달할 수 있어요.
      </p>
      <div className="guide-actions">
        <Button onClick={copyLink}>
          <span className="guide-action">
            {copied ? (
              <Check size={20} aria-hidden />
            ) : (
              <Link2 size={20} aria-hidden />
            )}
            {copied ? "링크 복사 완료" : "AI용 링크 복사"}
          </span>
        </Button>
        <a
          className="roots-btn"
          data-variant="soft"
          data-size="large"
          href={"./roots-ai-" + version + ".zip"}
          download
        >
          <span className="guide-action">
            <Download size={20} aria-hidden />
            전체 자료 다운로드 (ZIP)
          </span>
        </a>
      </div>
      {manual && (
        <p role="status">
          클립보드 접근이 차단됐어요. 아래 주소를 선택해 복사하세요.
          <br />
          <a className="guide-url" href={aiUrl}>
            {aiUrl}
          </a>
        </p>
      )}
      <p className="guide-hint">
        링크를 열 수 없는 AI에는{" "}
        <a href="./llms-full.txt" download>
          통합 TXT 파일
        </a>
        을 첨부하세요.
      </p>
    </>
  );
}
function Guide({ ai }: { ai: boolean }) {
  return (
    <div className="reading">
      <h1>{ai ? "AI Guide" : "시작하기"}</h1>
      {ai ? (
        <>
          <GuideActions />
          <h2>작업 시작 프롬프트</h2>
          <Block value={brief} />
          <h2>React 설치</h2>
          <Block value={install} />
          <h2>정적 웹에서 사용하기</h2>
          <p>지도 핀, 막대 차트, Google 로그인 버튼을 React 없이 확인하세요.</p>
          <div className="links">
            <a href="./recipes.html">동작 예제 보기</a>
            <a href="./roots-static.zip" download>
              HTML·CSS 내려받기
            </a>
          </div>
          <h2>파일별 다운로드</h2>
          <div className="links">
            {[
              "llms.txt",
              "policy.json",
              "registry.json",
              "tokens.json",
              "DESIGN.md",
              "HANDOFF.md",
              "WEB-COVERAGE.md",
              "AGENTS.md",
            ].map((f) => (
              <a key={f} href={"./" + f} download>
                {f} ↓
              </a>
            ))}
          </div>
          <h2>작업 완료 기준</h2>
          <p>
            규격 위반이 있으면 수정부터 진행하세요. 숨기거나 예외로 등록하지
            않습니다. 테스트 결과와 재현 방법을 남기고 실제 제품에서 다시
            확인합니다.
          </p>
          <Block value="npx --no-install roots-check src" />
        </>
      ) : (
        <>
          <p className="lead">
            Roots는 작은 요소를 조합해 제품 화면을 만드는 공용 디자인
            시스템입니다.
          </p>
          <section aria-labelledby="principles-heading">
            <h2 id="principles-heading">{principles.heading}</h2>
            <p>{principles.summary}</p>
            <Stack direction="column" gap={8}>
              {principles.rules.map(({ title, example }, index) => (
                <Accordion key={title} title={title} defaultOpen={index === 0}>
                  <p>{example}</p>
                </Accordion>
              ))}
            </Stack>
          </section>
          <h2>하나의 화면이 만들어지는 과정</h2>
          {[
            "Switch",
            "SettingRow",
            "NotificationSettings",
            "SettingsLayout",
            "SettingsPage",
          ].map((n, i) => (
            <a className="step" key={n} href={"#/" + n}>
              <b>0{i + 1}</b>
              <span>
                {layers[i]} · {labels[i]}
              </span>
              <strong>{n}</strong>
              <ChevronRight size={18} />
            </a>
          ))}
          <h2>웹에서 자주 쓰는 기능</h2>
          <p>
            사이트 구조는 <Link href="#/WebHeader">웹 헤더</Link>와{" "}
            <Link href="#/SideNavigation">사이드 메뉴</Link>로 구성하고, 긴
            문서에는 <Link href="#/InPageNavigation">본문 목차</Link>를 둡니다.
          </p>
          <p>
            업무 목록은 <Link href="#/DataGrid">데이터 그리드</Link>에서
            편집하고 <Link href="#/TagInput">태그</Link>로 분류합니다. 예약에는{" "}
            <Link href="#/Calendar">월간 달력</Link>을, 첨부에는{" "}
            <Link href="#/FileUpload">파일 업로드</Link>를 사용하세요.
          </p>
          <p>
            <Link href="#/Carousel">캐러셀</Link>로 콘텐츠를 넘기고{" "}
            <Link href="#/CoachMark">단계별 안내</Link>로 사용법을 소개합니다.
            아이콘 버튼에는{" "}
            <Link href="#/VisuallyHidden">화면 읽기용 문구</Link>를 넣을 수
            있습니다.
          </p>
          <p>
            첫 Tab으로 <Link href="#/SkipLink">본문으로 건너뛰고</Link>, 문서
            이동에는 <Link href="#/Link">링크</Link>를 씁니다. 여러 조건을 고를
            때는 <Link href="#/CheckboxGroup">체크박스 그룹</Link>, 날짜별
            조회에는 <Link href="#/DateRangePicker">기간 입력</Link>을
            확인하세요.
          </p>
          <p>
            <a href="./WEB-COVERAGE.md" download>
              웹 기능 비교표 내려받기
            </a>
            에서 KRDS 47개 항목의 지원 범위와 추가 작업을 확인할 수 있습니다.
          </p>
          <h2>기능별 찾아보기</h2>
          <p>
            <Link href={coverage.source} newTab>
              Montage 공개 목록
            </Link>
            의 {coverage.count}개 항목을 Roots의 색상, 간격, 모션 규칙에 맞춰
            구현했습니다. 현재 웹용 기본 동작을 제공합니다. 검색에서 양쪽 이름을
            사용할 수 있습니다.
          </p>
          {categories.map((c) => (
            <section key={c}>
              <h3>{categoryNames[c]}</h3>
              <div className="links">
                {items
                  .filter((x) => x.category === c)
                  .map((x) => (
                    <a href={x.url} key={x.name}>
                      {x.name}
                      {x.reference &&
                      x.reference.replaceAll(" ", "").toLowerCase() !==
                        x.name.toLowerCase()
                        ? " · " + x.reference
                        : ""}
                    </a>
                  ))}
              </div>
            </section>
          ))}
          <h2>React 패키지 설치</h2>
          <p>React 18.3 또는 19 프로젝트에서 다음 명령을 실행하세요.</p>
          <Block value={install} />
          <Block value={snippet(items[0], items[0].props)} />
          <h2>라이트와 다크 모드</h2>
          <p>
            기본은 밝은 화면입니다. 어두운 배경에서는 상위 요소에 테마를
            지정하면 글자, 입력창과 버튼의 명암이 함께 전환됩니다.
          </p>
          <Block
            value={
              '<main data-roots-theme="dark">\n  <Button>저장하기</Button>\n</main>'
            }
          />
          <h2>제품 색상 선택</h2>
          <p>
            기본 화면에는 블랙에 가까운 다크네이비와 쿨그레이 역할 토큰을
            씁니다. 그림자와 팝업 뒤 배경에도 순수 검정을 쓰지 않습니다.
            그림이나 차트에는 <a href="#/foundation/color">컬러 팔레트</a>에서
            색을 선택해 복사하세요. 아래처럼 시리즈마다 이름과 색을 함께
            지정합니다.
          </p>
          <Block value={".series-sales { fill: var(--roots-teal-600) }"} />
          <h2>규격 검사</h2>
          <p>
            컴포넌트 패키지의 검사와 화면 검증을 함께 실행합니다. 외부
            프로젝트에 적용하는 방법은 README에 있습니다.
          </p>
          <Block value="npm run verify" />
          <div className="links">
            <a href="#/foundation">토큰 확인</a>
            <a href="#/guide">AI 인계</a>
            <a href="./README.md" download>
              README ↓
            </a>
          </div>
        </>
      )}
    </div>
  );
}
function App() {
  const [filter, change] = useStored("filter", "전체");
  const [category, chooseCategory] = useStored("category", "전체");
  function resetGallery() {
    change("전체");
    chooseCategory("전체");
  }

  const [path, go] = useState(slug),
    [modal, show] = useState(""),
    [msg, notify] = useState(""),
    [theme, setTheme] = useStored("theme", "light");
  const requested = path.split("/")[0];
  const route =
    items.find(
      (i) =>
        i.reference?.replaceAll(" ", "").toLowerCase() ===
        requested.replaceAll(" ", "").toLowerCase(),
    )?.name ?? requested;
  useEffect(() => {
    if (path.startsWith("foundation/")) {
      const el = document.getElementById(path.split("/")[1]);
      if (el) {
        el.scrollIntoView();
        document.fonts.ready.then(() => {
          if (slug() === path) el.scrollIntoView();
        });
      }
    }
  }, [path]);
  const dark = theme === "dark",
    current = items.find((i) => i.name === route);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    document.documentElement.dataset.rootsTheme = theme;
  }, [theme]);
  useEffect(() => {
    if (msg) {
      const t = setTimeout(() => notify(""), 2200);
      return () => clearTimeout(t);
    }
  }, [msg]);
  useEffect(() => {
    function hash() {
      show("");
      notify("");
      go(slug());
      if (!items.some((i) => slug().startsWith(i.name + "/")))
        window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    function key(e: KeyboardEvent) {
      if (document.querySelector(".roots-dialog[open]")) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show("search");
      }
    }
    window.addEventListener("hashchange", hash);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", hash);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    document.title =
      (current?.name || pages.find((x) => x[0] === route)?.[1] || "Roots") +
      " · Roots";
  }, [route]);
  const close = () => show("");
  return (
    <Feedback.Provider value={notify}>
      <SkipLink targetId="roots-main" />
      <header className="header">
        <Button
          variant="ghost"
          iconOnly
          data-ui="burger"
          onClick={() => show("nav")}
          aria-label="메뉴"
        >
          <Menu />
        </Button>
        <a className="logo" href="#/components">
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            width="32"
            height="32"
            fill="none"
          >
            <rect width="32" height="32" rx="9" fill="currentColor" />
            <path
              d="M10 24V8h7a5 5 0 0 1 0 10h-7m7 0 6 6m-13-6-5 5m11-5v7"
              stroke="var(--roots-canvas)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Roots <small>v{version}</small>
        </a>
        <nav aria-label="주 메뉴">
          {pages.map(([id, text]) => (
            <a
              key={id}
              aria-current={
                (current ? "components" : route) === id ? "page" : undefined
              }
              href={"#/" + id}
            >
              {text}
            </a>
          ))}
        </nav>
        <div className="actions">
          <Button
            variant="ghost"
            data-ui="open-search"
            onClick={() => show("search")}
            aria-label="검색"
          >
            <Search size={18} />
            <span>검색</span>
            <kbd>⌘ K</kbd>
          </Button>
          <Button
            variant="ghost"
            iconOnly
            aria-label={dark ? "라이트 모드" : "다크 모드"}
            onClick={() => setTheme(dark ? "light" : "dark")}
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
        </div>
      </header>
      <aside>
        <Side route={route} close={close} reset={resetGallery} />
      </aside>
      <main id="roots-main" ref={main} tabIndex={-1}>
        <div className="content">
          {current ? (
            <Detail
              i={current}
              section={path.split("/")[1] || ""}
              key={route}
            />
          ) : route === "foundation" ? (
            <Foundations motion={<MotionDemo />} />
          ) : route === "start" || route === "guide" ? (
            <Guide ai={route === "guide"} />
          ) : route === "components" ? (
            <Gallery
              filter={filter}
              change={change}
              category={category}
              chooseCategory={chooseCategory}
            />
          ) : (
            <>
              <h1>문서를 찾지 못했어요.</h1>
              <a href="#/components">컴포넌트 보기</a>
            </>
          )}
        </div>
      </main>
      {modal === "search" && <Finder close={close} />}
      {modal === "nav" && (
        <Modal title="Roots" drawer close={close}>
          <Side route={route} close={close} reset={resetGallery} />
        </Modal>
      )}
      {msg && <Toast message={msg} duration={0} />}
    </Feedback.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
