import { dailyExample, comparisonExample } from "./code";
import { useState, useRef, useEffect, type ComponentType } from "react";
import { Search } from "lucide-react";
import * as Kit from "../kit";
import type { Item, Value } from "./data";
export type Values = Record<string, Value>;
export function Example({
  item,
  values,
  fail,
  update,
  notify,
  showDesign,
}: {
  item: Item;
  values: Values;
  fail: boolean;
  showDesign: () => void;
  notify: (message: string) => void;
  update: (key: string, value: Value) => void;
}) {
  const [visible, show] = useState(false);
  const [value, set] = useState({ replies: true, news: false });
  const [saved, remember] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("roots-example") || "null") || value
      );
    } catch {
      return value;
    }
  });
  if (item.name === "Notice") {
    if (visible)
      return (
        <Kit.Button variant="soft" onClick={() => show(false)}>
          안내 다시 보기
        </Kit.Button>
      );
    const { dismissible, ...props } = values;
    return (
      <Kit.Notice
        {...props}
        onAction={() => notify("다음 로그인부터 팀만 볼 수 있어요.")}
        onClose={dismissible ? () => show(true) : undefined}
      >
        {String(values.children)}
      </Kit.Notice>
    );
  }
  if (item.name === "MapMarker")
    return <MarkerPreview values={values} update={update} />;
  if (item.name === "GoogleSignInButton")
    return <LoginPreview values={values} />;
  if (item.name === "BarChart")
    return values.chartMode === "일별 세로" ? (
      <Kit.BarChart
        variant="daily"
        label={values.days + "일 " + values.metric + " 수"}
        data={dailyExample(Number(values.days), String(values.metric))}
      />
    ) : (
      <Kit.BarChart
        variant="comparison"
        label="항목별 비교"
        data={comparisonExample}
      />
    );
  if (item.name === "SkipLink")
    return (
      <Kit.SkipLink targetId="example-usage">
        {String(values.children)}
      </Kit.SkipLink>
    );
  if (item.name === "Stack")
    return (
      <Kit.Stack
        direction={values.direction === "column" ? "column" : "row"}
        gap={values.gap as Kit.StackSpace}
        padding={values.padding as Kit.StackSpace}
      >
        <Kit.Badge tone="neutral">기획</Kit.Badge>
        <Kit.Badge tone="neutral">디자인</Kit.Badge>
        <Kit.Badge tone="neutral">개발</Kit.Badge>
      </Kit.Stack>
    );
  if (item.name === "SettingsPage")
    return (
      <Kit.SettingsPage
        initial={saved}
        onSave={async (v) => {
          await new Promise((r) => setTimeout(r, 650));
          if (fail) throw Error();
          localStorage.setItem("roots-example", JSON.stringify(v));
          remember(v);
        }}
      />
    );
  if (item.name === "NotificationSettings")
    return (
      <Kit.NotificationSettings
        value={value}
        onChange={set}
        disabled={!!values.disabled}
      />
    );
  if (item.name === "SettingsLayout")
    return (
      <Kit.SettingsLayout
        title={String(values.title)}
        actions={
          <Kit.Button block onClick={() => set({ replies: true, news: false })}>
            초기화
          </Kit.Button>
        }
      >
        <Kit.SettingRow
          label="댓글 알림"
          checked={value.replies}
          onChange={(e) => set({ ...value, replies: e.target.checked })}
        />
      </Kit.SettingsLayout>
    );
  const El = Kit[item.name as keyof typeof Kit] as ComponentType<
    Record<string, unknown>
  >;
  if (
    ["Alert", "BottomSheet", "Popup", "Toast", "Snackbar"].includes(item.name)
  ) {
    return (
      <El
        {...values}
        open
        onClose={() => notify(String(values.cancelLabel || "닫기") + " 선택")}
        onAction={() => notify("작업을 되돌렸어요.")}
        onConfirm={() =>
          notify(String(values.confirmLabel || "확인") + " 선택")
        }
      />
    );
  }
  if (item.name === "InPageNavigation")
    return <El {...values} onNavigate={showDesign} />;
  if (item.name === "Calendar")
    return (
      <El {...values} onValueChange={(day: string) => update("value", day)} />
    );
  if (item.name === "TagInput")
    return (
      <El {...values} onTagsChange={(tags: string[]) => update("tags", tags)} />
    );
  if (item.name === "DataGrid")
    return (
      <El
        {...values}
        onRowsChange={(rows: string[][]) => update("rows", rows)}
      />
    );
  if (item.name === "CoachMark")
    return (
      <El
        {...values}
        onFinish={(done: boolean) =>
          notify(done ? "안내를 마쳤어요." : "안내를 건너뛰었어요.")
        }
      />
    );
  if (item.name === "VisuallyHidden")
    return (
      <Kit.Stack>
        <Kit.Button iconOnly onClick={() => notify(String(values.children))}>
          <Search size={20} aria-hidden />
          <Kit.VisuallyHidden>{String(values.children)}</Kit.VisuallyHidden>
        </Kit.Button>
        <span>읽는 문구 · {String(values.children)}</span>
      </Kit.Stack>
    );
  if (item.name === "FileUpload")
    return (
      <div className="demo-file">
        <Kit.FileUpload
          label={String(values.label)}
          multiple={!!values.multiple}
          disabled={!!values.disabled}
          upload={(_, { signal, onProgress }) =>
            new Promise((resolve, reject) => {
              let n = 0;
              const timer = setInterval(() => {
                n += 10;
                onProgress(n);
                if (n >= 100 || (fail && n >= 60)) {
                  clearInterval(timer);
                  signal.removeEventListener("abort", stop);
                  if (fail) reject(Error());
                  else resolve();
                }
              }, 100);
              function stop() {
                clearInterval(timer);
                reject(signal.reason);
              }
              signal.addEventListener("abort", stop, { once: true });
            })
          }
        />
        <small>연습용입니다. 파일은 외부로 전송되지 않습니다.</small>
      </div>
    );
  if (item.name === "CheckboxGroup")
    return (
      <El
        {...values}
        onCheckedChange={(list: string[]) => update("checkedValues", list)}
      />
    );
  if (item.name === "DateRangePicker")
    return (
      <El
        {...values}
        onDatesChange={(dates: string[]) => update("dates", dates)}
      />
    );
  if ("index" in values)
    return <El {...values} onIndexChange={(v: number) => update("index", v)} />;
  if ("page" in values)
    return <El {...values} onPageChange={(v: number) => update("page", v)} />;
  if ("selected" in values)
    return (
      <El
        {...values}
        onSelectedChange={(v: boolean) => update("selected", v)}
      />
    );
  if (item.name === "Accordion")
    return <El {...values} onOpenChange={(v: boolean) => update("open", v)} />;
  if (item.name === "Menu")
    return <El {...values} onSelect={(v: string) => notify(v + " 선택")} />;
  if (item.name === "FilterButton")
    return (
      <>
        <El {...values} expanded={visible} onAction={() => show(true)} />
        <Kit.BottomSheet
          open={visible}
          title="지역 필터"
          confirmLabel="닫기"
          onClose={() => show(false)}
        >
          <Kit.Stack>
            {[0, 1, 2, 3].map((n) => (
              <Kit.Chip
                key={n}
                label={n === 0 ? "전체" : n + "곳"}
                selected={values.count === n}
                onSelectedChange={() => update("count", n)}
              />
            ))}
          </Kit.Stack>
        </Kit.BottomSheet>
      </>
    );
  if (
    [
      "IconButton",
      "TextButton",
      "TopNavigation",
      "ActionArea",
      "FallbackView",
      "ListCell",
      "SectionHeader",
      "Card",
      "ListCard",
    ].includes(item.name)
  )
    return (
      <El
        {...values}
        onAction={() =>
          notify(
            String(
              values.actionLabel ||
                values.primary ||
                values.label ||
                values.title,
            ) + " 선택",
          )
        }
        onCancel={() => notify("취소했어요.")}
        onBack={() => notify("뒤로 가기")}
      />
    );

  if ("defaultChecked" in values) {
    const { defaultChecked, ...props } = values;
    const Choice = Kit[item.name as keyof typeof Kit] as ComponentType<{
      [key: string]: unknown;
      onChange: React.ChangeEventHandler<HTMLInputElement>;
    }>;
    return (
      <Choice
        {...props}
        checked={!!defaultChecked}
        onChange={(e) => {
          if (values.indeterminate) update("indeterminate", false);
          update("defaultChecked", e.target.checked);
        }}
      />
    );
  }
  if (item.name === "Tabs")
    return (
      <Kit.Tabs
        label={String(values.label)}
        items={values.items as string[]}
        panels={values.panels as string[]}
        activeIndex={Number(values.initial)}
        onSelect={(i) => update("initial", i)}
      />
    );
  if (item.name === "SearchField")
    return (
      <Kit.SearchField
        label={String(values.label)}
        placeholder={String(values.placeholder)}
        value={String(values.defaultValue)}
        onSearch={(s) => update("defaultValue", s)}
      />
    );
  if (item.name === "Slider")
    return (
      <Kit.Slider
        label={String(values.label)}
        value={Number(values.defaultValue)}
        disabled={!!values.disabled}
        onChange={(e) => update("defaultValue", Number(e.target.value))}
      />
    );
  return <El {...values} />;
}

function MarkerPreview({
  values,
  update,
}: {
  values: Values;
  update: (key: string, v: Value) => void;
}) {
  const [source, setSource] = useState<HTMLButtonElement | null>(null);
  const dismiss = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(false);
  const close = () => {
    source?.focus();
    setSource(null);
    update("selected", false);
  };
  useEffect(() => {
    if (source) dismiss.current?.focus();
  }, [source]);
  return (
    <div
      className="metric-demo"
      onKeyDown={(e) => {
        if (e.key === "Escape" && source) close();
      }}
    >
      <div className="marker-surface">
        <Kit.MapMarker
          kind="pin"
          name="중앙 수영장"
          selected={!!values.selected}
          onPreview={(e) => {
            setSource(e.currentTarget);
            update("selected", true);
          }}
        />
        <Kit.MapMarker
          kind="cluster"
          count={Number(values.markerCount)}
          selected={source?.dataset.kind === "cluster"}
          atMaxZoom={!!values.atMaxZoom}
          onZoom={() => {
            setSource(null);
            update("selected", false);
            update("atMaxZoom", true);
            setZoom(true);
          }}
          onList={(e) => {
            update("selected", false);
            setSource(e.currentTarget);
          }}
        />
      </div>
      {source ? (
        <div className="marker-result">
          {source.dataset.kind === "cluster" ? (
            <>
              <strong>같은 위치의 시설 {Number(values.markerCount)}곳</strong>
              <ol>
                {Array.from({ length: Number(values.markerCount) }, (_, i) => (
                  <li key={i}>중앙 수영장 {i + 1}관</li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <strong>중앙 수영장</strong>
              <div>자유수영 · 25m 레인</div>
            </>
          )}
          <Kit.Button
            ref={dismiss}
            size="medium"
            variant="soft"
            onClick={close}
          >
            닫기
          </Kit.Button>
        </div>
      ) : (
        <div role="status">
          {zoom && values.atMaxZoom
            ? "최대 확대입니다. 묶음을 다시 눌러 목록을 보세요."
            : "핀이나 숫자를 선택하세요."}
        </div>
      )}
    </div>
  );
}
function LoginPreview({ values }: { values: Values }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div className="metric-demo">
      <Kit.GoogleSignInButton
        loading={busy || !!values.loading}
        disabled={!!values.disabled}
        onClick={() => {
          setBusy(true);
          timer.current = window.setTimeout(() => {
            setBusy(false);
            setResult(
              values.loginResult === "취소"
                ? "연결을 취소했어요."
                : values.loginResult === "실패"
                  ? "연결하지 못했어요. 다시 시도하세요."
                  : "연결했어요.",
            );
          }, 900);
        }}
      />
      <div role="status">{busy || values.loading ? "연결 중" : result}</div>
    </div>
  );
}
