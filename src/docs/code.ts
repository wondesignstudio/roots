import type { Item, Value } from "./data";
export function snippet(i: Item, values: Record<string, Value>) {
  let { children, ...rest } = values;
  if (i.name === "Notice") delete rest.dismissible;
  const props = Object.entries(rest)
    .map(([k, v]) => (v === true ? k : k + "={" + JSON.stringify(v) + "}"))
    .join(" ");
  let markup =
    "<" +
    i.name +
    (props ? " " + props : "") +
    (children !== undefined
      ? ">{" + JSON.stringify(children) + "}</" + i.name + ">"
      : " />");
  let list = i.name,
    head = "";
  function addProps(extra: string) {
    markup = markup.replace("<" + i.name, "<" + i.name + " " + extra);
  }
  if (i.name === "Notice") {
    if (values.actionLabel)
      addProps('onAction={()=>console.log("안내 행동 선택")}');
    if (values.dismissible) {
      head =
        "  const [closed,setClosed]=useState(false)\n  if(closed)return null\n";
      addProps("onClose={()=>setClosed(true)}");
    }
  }
  if (i.name === "FileUpload") {
    list += ", multipartUpload";
    addProps('upload={multipartUpload("/api/uploads")}');
  }
  if (i.name === "VisuallyHidden") {
    list += ", Button";
    markup =
      '<Button iconOnly onClick={()=>console.log("검색")}><span aria-hidden>⌕</span>' +
      markup +
      "</Button>";
  }
  if (i.name === "InPageNavigation")
    markup =
      "<>" +
      markup +
      (values.ids as string[])
        .map(
          (id, k) =>
            '<h2 tabIndex={-1} id="' +
            id +
            '">' +
            (values.items as string[])[k] +
            "</h2>",
        )
        .join("") +
      "</>";
  if (i.name === "CoachMark")
    addProps('onFinish={done=>console.log("완료 여부",done)}');
  const stateKey =
    i.name === "Calendar"
      ? "value"
      : i.name === "DataGrid"
        ? "rows"
        : [
            "tags",
            "index",
            "selected",
            "page",
            "open",
            "checkedValues",
            "dates",
          ].find((k) => k in values);
  if (stateKey && i.name !== "PageCounter" && i.name !== "MapMarker") {
    const cb = (
      {
        tags: "onTagsChange",
        value: "onValueChange",
        rows: "onRowsChange",
        index: "onIndexChange",
        selected: "onSelectedChange",
        page: "onPageChange",
        open: "onOpenChange",
        checkedValues: "onCheckedChange",
        dates: "onDatesChange",
      } as Record<string, string>
    )[stateKey];
    head =
      "  const [value,setValue] = useState(" +
      JSON.stringify(values[stateKey]) +
      ")\n";
    markup = markup
      .replace(
        stateKey + "={" + JSON.stringify(values[stateKey]) + "}",
        stateKey + "={value}",
      )
      .replace(" " + stateKey + " ", " " + stateKey + "={value} ");
    addProps(cb + "={setValue}");
  }
  if (["Alert", "BottomSheet", "Popup", "Toast", "Snackbar"].includes(i.name)) {
    list += ", Button";
    head = "  const [open,setOpen] = useState(false)\n";
    addProps(
      "open={open} onClose={()=>setOpen(false)}" +
        (i.name === "Snackbar"
          ? ' onAction={()=>console.log("실행 취소")}'
          : i.name === "Toast"
            ? ""
            : ' onConfirm={()=>console.log("확인")}'),
    );
    markup =
      "<>\n    <Button onClick={()=>setOpen(true)}>" +
      i.ko +
      " 보기</Button>\n    " +
      markup +
      "\n  </>";
  }
  if (i.name === "SkipLink")
    markup =
      "<>\n    " +
      markup +
      '\n    <main id="content" tabIndex={-1}>본문</main>\n  </>';
  if (i.name === "FilePicker")
    addProps("onFilesChange={files=>console.log(files.length)}");
  if (i.name === "Menu") addProps("onSelect={item=>console.log(item)}");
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
    ].includes(i.name)
  ) {
    addProps(
      'onAction={()=>console.log("선택")}' +
        (i.name === "ActionArea"
          ? ' onCancel={()=>console.log("취소")}'
          : i.name === "TopNavigation"
            ? " onBack={()=>history.back()}"
            : ""),
    );
  }
  if (i.name === "FilterButton") {
    list += ", BottomSheet, Chip, Stack";
    head =
      "  const [open,setOpen] = useState(false)\n  const [count,setCount] = useState(" +
      values.count +
      ")\n";
    addProps("expanded={open} onAction={()=>setOpen(true)}");
    markup = `<>
    ${markup.replace("count={" + values.count + "}", "count={count}")}
    <BottomSheet open={open} title="지역 필터" confirmLabel="닫기" onClose={()=>setOpen(false)}>
      <Stack>{[0,1,2,3].map(n=>
        <Chip key={n} label={n ? n+"곳" : "전체"} selected={count===n} onSelectedChange={()=>setCount(n)} />
      )}</Stack>
    </BottomSheet>
  </>`;
  }
  if (i.name === "Stack") {
    list += ", Badge";
    markup =
      "<Stack " +
      props +
      '>\n    <Badge tone="neutral">기획</Badge>\n    <Badge tone="neutral">디자인</Badge>\n    <Badge tone="neutral">개발</Badge>\n  </Stack>';
  }
  if (i.name === "SettingsPage")
    markup =
      '<SettingsPage onSave={async value => {\n    localStorage.setItem("preferences", JSON.stringify(value))\n  }} />';
  if (i.name === "NotificationSettings") {
    head = "  const [value, setValue] = useState({replies:true, news:false})\n";
    markup =
      "<NotificationSettings value={value} onChange={setValue} " +
      props +
      " />";
  }
  if (i.name === "SettingsLayout") {
    list += ", Button, SettingRow";
    head = "  const [checked, setChecked] = useState(true)\n";
    markup =
      "<SettingsLayout " +
      props +
      ' actions={<Button block onClick={() => setChecked(true)}>초기화</Button>}>\n    <SettingRow label="댓글 알림" checked={checked} onChange={e => setChecked(e.target.checked)} />\n  </SettingsLayout>';
  }
  if (i.name === "MapMarker") {
    head = `  const [active,setActive]=useState<HTMLButtonElement|null>(null)
  const [max,setMax]=useState(${values.atMaxZoom})\n`;
    markup = `<div>
     <MapMarker kind="pin" name="중앙 수영장" selected={active ? active.dataset.kind==="pin" : ${values.selected}} onPreview={e=>setActive(e.currentTarget)} />
     <MapMarker kind="cluster" count={${values.markerCount}} selected={active?.dataset.kind==="cluster"} atMaxZoom={max}
       onZoom={()=>{setActive(null);setMax(true)}} onList={e=>setActive(e.currentTarget)} />
     {max && !active && <p role="status">최대 확대입니다. 묶음을 다시 누르면 목록이 열립니다.</p>}
     {active && <div role="region" aria-label="선택 결과">
       {active.dataset.action==="list" ? "같은 위치의 시설 목록" : "중앙 수영장 미리보기"}
       <button type="button" autoFocus onClick={()=>{active.focus();setActive(null)}}>닫기</button>
     </div>}
    </div>`;
  }
  if (i.name === "BarChart") {
    const daily = values.chartMode === "일별 세로";
    const entries = daily
      ? dailyExample(Number(values.days), String(values.metric))
      : comparisonExample;
    markup = `<BarChart variant="${daily ? "daily" : "comparison"}" label="${daily ? values.days + "일 " + values.metric + " 수" : "항목별 비교"}" data={${JSON.stringify(entries, null, 2)}} />`;
  }
  if (i.name === "GoogleSignInButton") {
    head = `  const [busy,setBusy]=useState(false)
  const [message,setMessage]=useState("")
  async function start(){
    if(busy) return
    setBusy(true)
    setMessage("연결 중")
    try{
      // 실제 제품에서는 이 부분을 인증 요청으로 교체하세요.
      await new Promise(resolve=>setTimeout(resolve,800))
      setMessage("${values.loginResult === "실패" ? "연결 실패 · 다시 시도하세요" : values.loginResult === "성공" ? "연결 완료" : "연결 취소"}")
    } catch {setMessage("다시 시도하세요")}
    finally {setBusy(false)}
  }\n`;
    markup = `<div><GoogleSignInButton onClick={start} loading={busy || ${values.loading}} disabled={${values.disabled}} /><p role="status">{message}</p></div>`;
  }
  return (
    (head ? 'import { useState } from "react"\n' : "") +
    "import { " +
    list +
    ' } from "@roots/ui"\nimport "@roots/ui/style.css"\n\nexport default function Example() {\n' +
    head +
    "  return " +
    markup +
    "\n}"
  );
}

export function dailyExample(days: number, metric: string) {
  const values = [
    48,
    36,
    80,
    112,
    70,
    66,
    124,
    58,
    72,
    69,
    92,
    105,
    83,
    78,
    120,
    96,
    118,
    130,
    60,
    87,
    150,
    84,
    0,
    null,
    "pending",
    175,
    142,
    118,
  ] as const;
  return values
    .map((v, i) => ({
      date: new Date(Date.UTC(2026, 10, 24 + i)).toISOString().slice(0, 10),
      value: typeof v === "number" && metric === "조회" ? v * 2 : v,
      today: i === 27,
    }))
    .slice(-days);
}
export const comparisonExample = [
  { label: "상세 진입", numerator: 175, denominator: 280 },
  {
    label: "주말 자유수영 시설 안내 페이지에서 운영시간 자세히 보기",
    numerator: 0,
    denominator: 280,
  },
  { label: "예약 완료", numerator: 0, denominator: 0 },
  { label: "공유", numerator: null, denominator: 280 },
  { label: "저장", numerator: "pending", denominator: null },
] as const;
