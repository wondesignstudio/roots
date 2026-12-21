import {
  CornerDemo,
  StateGrid,
  Hierarchy,
  HitGrid,
  GapGrid,
} from "./GuideFigures";
import { List } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Badge,
  Button,
  Checkbox,
  Switch,
  Radio,
  CheckMark,
  Chip,
  Notice,
  SearchField,
  TextField,
  FormField,
  IconButton,
  InPageNavigation,
  Progress,
  Avatar,
  Loading,
  Thumbnail,
} from "../kit";
import * as Kit from "../kit";
import type { Item } from "./data";
import "./component-guide.css";

const passive = new Set(
  "Badge Progress Avatar Stack SettingsLayout AvatarGroup PlayBadge Thumbnail PushBadge Toast Loading Skeleton PageCounter ProgressTracker Divider VisuallyHidden BarChart".split(
    " ",
  ),
);
const subjects: Record<string, [string, string, string]> = {
  Card: ["Link area", "Content order", "Ratio"],
  ListCard: ["Link area", "Content order", "Vertical align"],
  Thumbnail: ["Fallback", "Overlay", "Ratio"],
  AvatarGroup: ["Overflow", "Stacking", "Border"],
  Avatar: ["Presentation", "Name", "Size"],
  Badge: ["Role", "Hierarchy", "Spacing"],
  ListCell: ["Clickable area", "Leading content", "Vertical align"],
  IconButton: ["Clickable area", "Usage", "Gap"],
  Snackbar: ["Close button", "Action", "Size"],
  Toast: ["Duration", "Usage", "Size"],
  Alert: ["Dimmer", "Heading", "Mobile"],
  BottomSheet: ["Action area", "Usage", "Resize"],
  Popup: ["Action area", "Heading", "Size"],
  Popover: ["Close button", "Usage", "Position"],
  Menu: ["Interaction", "Contents", "Position"],
  Tooltip: ["Interaction", "Shortcut", "Position"],
  SearchField: ["Clear button", "Usage", "Size"],
  FormField: ["Label placement", "Validation check", "Gap"],
  TextField: ["Interaction", "Label placement", "Size"],
  TextArea: ["Interaction", "Bottom", "Resize"],
  Select: ["Trigger", "Usage", "Overflow"],
  DatePicker: ["Interaction", "Range select", "Localization"],
  TimePicker: ["Interaction", "Localization", "Size"],
  Accordion: ["Clickable area", "Expanded", "Vertical padding"],
  Switch: ["Clickable area", "Form", "Size"],
  ActionArea: ["Interaction", "With alternative", "Layout"],
  Chip: ["Clickable area", "Role", "Gap"],
  Table: ["Interaction", "Table head", "Align"],
  Pagination: ["Moving control", "Current page", "Size"],
  Category: ["Interaction", "Usage", "Size and gap"],
  TopNavigation: ["Leading button", "Title", "Trailing button"],
  BottomNavigation: ["Interaction", "Usage", "Label"],
  Tabs: ["Interaction", "Usage", "Resize"],
  Loading: ["Presentation", "Usage", "Size"],
  Skeleton: ["Presentation", "Content order", "Text align"],
  Progress: ["Value", "Usage", "Size"],
  BarChart: ["Values", "Comparison", "Scale"],
  MapMarker: ["Zoom", "Selection", "Size"],
  GoogleSignInButton: ["Clickable area", "Brand", "Size"],
};
function topics(i: Item) {
  return (
    subjects[i.name] ?? [
      passive.has(i.name) ? "Presentation" : "Clickable area",
      "Hierarchy",
      "Gap",
    ]
  );
}
function sections(i: Item) {
  return [
    ["anatomy", "Anatomy"],
    ["variants", "Variants"],
    ["states", "States"],
    ...(i.name === "Button"
      ? [
          ["size", "Size"],
          ["loading", "Button loading"],
        ]
      : []),
    ...(["Card", "ListCard", "Thumbnail"].includes(i.name)
      ? [["radius", "Radius"]]
      : []),
    ["interaction", topics(i)[0]],
    ["hierarchy", topics(i)[1]],
    ["gap", topics(i)[2]],
    ["example-usage", "How to use"],
    ["customize", "Customize"],
    ...(i.name === "Checkbox"
      ? []
      : [
          ["example-access", "접근성"],
          ["example-related", "조합 관계"],
        ]),
  ];
}
export function GuideRail({ item, section }: { item: Item; section: string }) {
  const entries = useMemo(() => sections(item), [item]);
  const ids = useMemo(() => entries.map(([id]) => id), [entries]);
  const ref = useRef<HTMLDivElement>(null);
  const offset = 144;
  const [current, setCurrent] = useState("anatomy");
  useEffect(() => {
    const rail = ref.current!;
    const adjust = () => reveal();

    const reveal = () => {
      const active = rail.querySelector<HTMLAnchorElement>(
        '[aria-current="location"]',
      );
      if (!active) return;
      setCurrent(active.hash.split("/").at(-1) || "anatomy");
      const bounds = rail.getBoundingClientRect(),
        box = active.getBoundingClientRect();
      if (box.left < bounds.left || box.right > bounds.right)
        rail.scrollLeft += box.left - bounds.left - 16;
      if (box.top < bounds.top || box.bottom > bounds.bottom)
        rail.scrollTop += box.top - bounds.top - 8;
    };
    const observer = new MutationObserver(reveal);
    observer.observe(rail, {
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-current"],
    });
    window.addEventListener("resize", adjust);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", adjust);
    };
  }, []);
  useEffect(() => {
    if (
      !ids.includes(section) &&
      !["example-access", "example-related"].includes(section)
    )
      return;
    let alive = true;
    function jump() {
      const heading = document.getElementById(section);
      if (!alive || !heading) return;
      heading.focus({ preventScroll: true });
      window.scrollTo({
        top: Math.round(heading.getBoundingClientRect().top + scrollY - offset),
        behavior: "instant",
      });
    }
    jump();
    document.fonts.ready.then(jump);
    return () => {
      alive = false;
    };
  }, [section, ids, offset]);
  return (
    <div className="guide-rail" ref={ref}>
      <label className="guide-mobile">
        <List size={20} aria-hidden />
        <select
          aria-label="페이지 내 이동"
          value={current}
          onChange={(e) => {
            location.hash = "#/" + item.name + "/" + e.target.value;
          }}
        >
          {entries.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <strong>On this page</strong>
      <nav aria-label="상세 문서 목차">
        <InPageNavigation
          embedded
          label="이 페이지의 목차"
          items={entries.map(([, title]) => title)}
          ids={ids}
          offset={offset}
          hrefPrefix={"#/" + item.name + "/"}
          onNavigate={(id) =>
            document.getElementById(id)?.focus({ preventScroll: true })
          }
        />
      </nav>
    </div>
  );
}

const tones = [
  ["info", "안내", "파일은 최대 10MB까지 올릴 수 있어요."],
  ["success", "완료", "파일 3개를 모두 올렸어요."],
  [
    "warning",
    "주의",
    "같은 이름의 파일이 있어요. 계속하면 기존 파일을 덮어써요.",
  ],
  [
    "danger",
    "오류",
    "파일을 올리지 못했어요. 연결 상태를 확인하고 다시 시도해 주세요.",
  ],
] as const;
export function StatusExamples() {
  return (
    <div className="status-examples">
      {tones.map(([tone, title, text]) => (
        <div key={tone}>
          <div>
            <strong>{title}</strong>
            <code>{tone}</code>
          </div>
          <Notice tone={tone}>{text}</Notice>
        </div>
      ))}
    </div>
  );
}
function Examples({ samples }: { samples: [string, ReactNode][] }) {
  return (
    <div className="design-samples">
      {samples.map(([label, content]) => (
        <div key={label}>
          <div inert>{content}</div>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
function Variation({ item: i }: { item: Item }) {
  switch (i.name) {
    case "Card":
    case "ListCard":
      return (
        <Examples
          samples={[
            [
              "분류 포함",
              <Kit.Card
                badge="여행"
                title="여름 산책"
                description="주말에 가기 좋은 길"
              />,
            ],
            ["제목 중심", <Kit.Card title="여름 산책" />],
          ].map(([label, node], k) => [
            String(label),
            i.name === "ListCard" ? (
              <Kit.ListCard title="여름 산책" badge={k ? undefined : "여행"} />
            ) : (
              node
            ),
          ])}
        />
      );
    case "AvatarGroup":
      return (
        <Examples
          samples={([2, 4] as const).map((limit) => [
            limit + "명 표시",
            <Kit.AvatarGroup
              limit={limit}
              names={["김지우", "이주원", "박현", "정민서"]}
            />,
          ])}
        />
      );
    case "PushBadge":
      return (
        <Examples
          samples={[1, 12, 105].map((count) => [
            count + "개",
            <Kit.PushBadge count={count} />,
          ])}
        />
      );
    case "Skeleton":
      return (
        <Examples
          samples={[1, 2, 3].map((lines) => [
            lines + "줄",
            <Kit.Skeleton lines={lines} />,
          ])}
        />
      );
    case "Slider":
      return (
        <Examples
          samples={[0, 50, 100].map((value) => [
            String(value),
            <Kit.Slider label="음량" defaultValue={value} />,
          ])}
        />
      );
    case "Select":
      return (
        <Examples
          samples={["공개", "비공개"].map((label, k) => [
            k ? "잠금" : "기본",
            <Kit.Select label="공개 범위" options={[label]} disabled={!!k} />,
          ])}
        />
      );
    case "FilterButton":
      return (
        <Examples
          samples={[0, 2].map((count) => [
            count ? "조건 적용" : "기본",
            <Kit.FilterButton label="지역" count={count} />,
          ])}
        />
      );
    case "Accordion":
      return (
        <Examples
          samples={[false, true].map((open) => [
            open ? "펼침" : "접힘",
            <Kit.Accordion open={open} title="신청 방법">
              신청서를 작성하세요.
            </Kit.Accordion>,
          ])}
        />
      );
    case "FramedStyle":
      return (
        <Examples
          samples={[false, true].map((selected) => [
            selected ? "선택" : "기본",
            <Kit.FramedStyle selected={selected} title="주간 요약" />,
          ])}
        />
      );
    case "PageCounter":
      return (
        <Examples
          samples={[1, 4, 8].map((page) => [
            page + "번째",
            <Kit.PageCounter page={page} total={8} />,
          ])}
        />
      );
    case "SettingRow":
      return (
        <Examples
          samples={[false, true].map((on) => [
            on ? "켜짐" : "꺼짐",
            <Kit.SettingRow label="알림" defaultChecked={on} />,
          ])}
        />
      );
    case "Notice":
      return <StatusExamples />;
    case "Button":
      return (
        <Examples
          samples={["fill", "soft", "outline", "ghost"].map((v) => [
            v,
            <Button variant={v as "fill" | "soft" | "outline" | "ghost"}>
              저장하기
            </Button>,
          ])}
        />
      );
    case "IconButton":
      return (
        <Examples
          samples={(["fill", "soft", "outline", "ghost"] as const).map((v) => [
            v,
            <IconButton label="저장" icon="bookmark" variant={v} />,
          ])}
        />
      );
    case "Badge":
      return (
        <Examples
          samples={tones.map(([tone, label]) => [
            tone,
            <Badge dot tone={tone}>
              {label}
            </Badge>,
          ])}
        />
      );
    case "Thumbnail":
      return (
        <Examples
          samples={(["wide", "landscape", "square"] as const).map((ratio) => [
            ratio,
            <Thumbnail alt="이미지 없음" ratio={ratio} />,
          ])}
        />
      );
    case "Avatar":
      return (
        <Examples
          samples={["김서준", "Olivia", ""].map((name) => [
            name || "이름 없음",
            <Avatar name={name} />,
          ])}
        />
      );
    case "Loading":
      return (
        <Examples
          samples={([16, 24, 32, 40] as const).map((size) => [
            size + "px",
            <Loading size={size} label="로딩" />,
          ])}
        />
      );
    default:
      return null;
  }
}
function States({ name }: { name: string }) {
  if (name === "Button")
    return (
      <Examples
        samples={[
          ["기본", <Button>저장</Button>],
          ["처리 중", <Button loading>저장</Button>],
          ["비활성", <Button disabled>저장</Button>],
          ["위험한 행동", <Button tone="danger">삭제</Button>],
        ]}
      />
    );
  if (name === "FormField")
    return (
      <Examples
        samples={[
          [
            "도움말",
            <FormField label="이메일" hint="초대장을 받을 주소예요." />,
          ],
          [
            "오류",
            <FormField
              label="이메일"
              defaultValue="name"
              error="@를 입력해 주세요."
            />,
          ],
        ]}
      />
    );
  if (name === "TextField")
    return (
      <Examples
        samples={[
          ["기본", <TextField label="이름" placeholder="이름" />],
          ["오류", <TextField label="이름" invalid defaultValue="123" />],
          ["잠금", <TextField label="이름" disabled defaultValue="이수현" />],
        ]}
      />
    );
  if (name === "SearchField")
    return (
      <Examples
        samples={[
          ["비어 있음", <SearchField label="검색" placeholder="팀원 검색" />],
          ["입력 후", <SearchField label="검색" defaultValue="김지우" />],
        ]}
      />
    );
  if (name === "Progress")
    return (
      <Examples
        samples={[0, 50, 100].map((n) => [
          n + "%",
          <Progress value={n} label="업로드" />,
        ])}
      />
    );
  if (!["Checkbox", "Switch", "Radio", "CheckMark", "Chip"].includes(name))
    return null;
  return (
    <Examples
      samples={["기본", "선택", "비활성"].map((label, index) => {
        const props = {
          label: "알림 받기",
          defaultChecked: index === 1,
          disabled: index === 2,
        };
        return [
          label,
          name === "Checkbox" ? (
            <Checkbox {...props} />
          ) : name === "Switch" ? (
            <Switch {...props} />
          ) : name === "Radio" ? (
            <Radio name={"sample-" + index} {...props} />
          ) : name === "Chip" ? (
            <Chip label="알림" selected={index === 1} disabled={index === 2} />
          ) : (
            <CheckMark {...props} />
          ),
        ];
      })}
    />
  );
}
function HitExample({ name }: { name: string }) {
  if (
    ![
      "Checkbox",
      "Switch",
      "Radio",
      "IconButton",
      "Button",
      "CheckMark",
    ].includes(name)
  )
    return null;
  return (
    <div className="hit-demo">
      <div inert>
        {name === "Button" ? (
          <Button icon="plus">추가하기</Button>
        ) : name === "IconButton" ? (
          <IconButton label="저장" icon="bookmark" />
        ) : name === "Radio" ? (
          <Radio name="sample-hit" label="매주" />
        ) : name === "Switch" ? (
          <Switch label="알림" />
        ) : name === "CheckMark" ? (
          <CheckMark label="확인했어요" />
        ) : (
          <Checkbox label="새 소식 받기" />
        )}
      </div>
      <span>점선 안쪽 전체를 누를 수 있습니다.</span>
    </div>
  );
}
export function DesignGuide({
  item: i,
  words,
}: {
  item: Item;
  words: Record<string, string>;
}) {
  const d = i.design;
  const choice = i.name === "Checkbox",
    matrix = ["Checkbox", "Radio", "Switch", "Button"].includes(i.name);
  const radius = ["Card", "ListCard", "Thumbnail"].includes(i.name);
  return (
    <>
      {d.layout && <p>{d.layout}</p>}
      <h2 id="states" tabIndex={-1}>
        States
      </h2>
      {matrix ? (
        <StateGrid name={i.name} />
      ) : (
        <>
          <Variation item={i} />
          <States name={i.name} />
          <ul className="state-list">
            {d.states.map((state) => (
              <li key={state}>{state}</li>
            ))}
          </ul>
        </>
      )}
      {i.name === "Button" && (
        <>
          <h2 id="size" tabIndex={-1}>
            Size
          </h2>
          <Examples
            samples={(
              [
                ["small", 32],
                ["medium", 40],
                ["large", 48],
                ["xlarge", 56],
              ] as const
            ).map(([size, height]) => [
              size + " · " + height + "px",
              <Button size={size}>저장</Button>,
            ])}
          />
          <h2 id="loading" tabIndex={-1}>
            Button loading
          </h2>
          <States name="Button" />
          <p>
            요청이 진행되는 동안 버튼의 이름을 남기고 다시 누르지 못하도록
            합니다.
          </p>
        </>
      )}
      {radius && (
        <>
          <h2 id="radius" tabIndex={-1}>
            Radius
          </h2>
          <CornerDemo initial={i.name === "ListCard" ? "list" : "card"} />
          <a href="#/foundation/radius">중첩 모서리 규칙 ↗</a>
        </>
      )}
      <h2 id="interaction" tabIndex={-1}>
        {topics(i)[0]}
      </h2>
      {choice ? <HitGrid /> : <HitExample name={i.name} />}
      <p>{d.interaction}</p>
      {choice && (
        <ul className="guide-bullets">
          <li>Cell · stretch를 켜면 행의 빈 곳까지 선택할 수 있습니다.</li>
          <li>Input · 기본형은 상자와 문구까지만 누를 수 있습니다.</li>
        </ul>
      )}
      <h2 id="hierarchy" tabIndex={-1}>
        {topics(i)[1]}
      </h2>
      <Hierarchy name={i.name} />
      {!(choice || i.name === "Button") && <p>{d.hierarchy}</p>}
      <h2 id="gap" tabIndex={-1}>
        {topics(i)[2]}
      </h2>
      {choice && <GapGrid />}
      <p>
        {d.gap}{" "}
        {choice && "항목을 세로로 쌓을 때는 8px 또는 12px 간격으로 시작하세요."}
      </p>
    </>
  );
}
