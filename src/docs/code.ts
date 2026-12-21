import type { Item, Value } from "./data";
export function snippet(i: Item, values: Record<string, Value>) {
  let { children, ...rest } = values;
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
  if (stateKey && i.name !== "PageCounter") {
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
      '>\n    <Badge>기획</Badge>\n    <Badge tone="success">디자인</Badge>\n    <Badge tone="warning">개발</Badge>\n  </Stack>';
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
