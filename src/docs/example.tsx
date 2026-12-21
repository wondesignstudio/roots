import { useState, type ComponentType } from "react";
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
        <Kit.Badge>기획</Kit.Badge>
        <Kit.Badge tone="success">디자인</Kit.Badge>
        <Kit.Badge tone="warning">개발</Kit.Badge>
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
        onChange={(e) => update("defaultChecked", e.target.checked)}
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
