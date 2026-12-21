import { type ReactNode, type ComponentType } from "react";
import {
  ChartColumn,
  PanelLeft,
  Menu,
  CalendarDays,
  Table2,
  List,
  Upload,
  EyeOff,
  Tags,
  Lightbulb,
  GalleryHorizontal,
  MousePointer2,
  Bell,
  Mail,
  Check,
} from "lucide-react";
import {
  Stack,
  Slider,
  Button,
  Switch,
  Checkbox,
  Radio,
  Badge,
  TextField,
  Progress,
  Avatar,
  Select,
  SearchField,
  Notice,
  SettingRow,
  Tabs,
  FormField,
} from "../kit";
import { items } from "./data";
import * as Kit from "../kit";
function ExtraSample({ name }: { name: string }) {
  const item = items.find((x) => x.name === name)!;
  const El = Kit[name as keyof typeof Kit] as ComponentType<
    Record<string, unknown>
  >;
  if (name === "MapMarker")
    return (
      <Kit.Stack direction="row" gap={8}>
        <Kit.MapMarker kind="pin" name="중앙 수영장" />
        <Kit.MapMarker kind="cluster" count={12} />
      </Kit.Stack>
    );
  if (name === "GoogleSignInButton") return <Kit.GoogleSignInButton />;
  const miniatures = {
    BarChart: [ChartColumn, "일별 방문", "7일 · 28일"],
    SideNavigation: [PanelLeft, "기본 요소", "버튼 · 스위치"],
    WebHeader: [Menu, "Roots", "기본 요소  ›"],
    Calendar: [CalendarDays, "12월", "20   21   22"],
    TagInput: [Tags, "태그 입력", "기획 ×   디자인 ×"],
    FileUpload: [Upload, "파일 선택", "끌어다 놓기"],
    CoachMark: [Lightbulb, "1 / 3", "검색 방법"],
    DataGrid: [Table2, "업무 현황", "설계      80%"],
    InPageNavigation: [List, "목차", "사용 기준"],
    VisuallyHidden: [EyeOff, "읽기 문구", "검색 열기"],
    Carousel: [GalleryHorizontal, "화면 설계", "‹     2 / 3     ›"],
  } as const;
  if (Object.hasOwn(miniatures, name)) {
    const [Icon, title, detail] = miniatures[name as keyof typeof miniatures];
    return (
      <div className="mini menu-sample">
        <strong>
          <Icon aria-hidden size={16} />
          {title}
        </strong>
        <span>{detail}</span>
      </div>
    );
  }
  if (["Alert", "BottomSheet", "Popup"].includes(name))
    return (
      <div className="mini overlay-sample">
        <b>{String(item.props.title)}</b>
        <Button size="small" block>
          {String(item.props.confirmLabel)}
        </Button>
      </div>
    );
  if (["Toast", "Snackbar"].includes(name))
    return (
      <span className="bubble">
        {String(item.props.message)}
        {name === "Snackbar" && <b>실행 취소</b>}
      </span>
    );
  if (name === "Tooltip")
    return (
      <div className="hint-sample">
        <small>검색 열기 · ⌘ K</small>
        <Button size="small" variant="soft">
          단축키
        </Button>
      </div>
    );
  if (name === "Popover")
    return (
      <div className="mini">
        <b>팀에 공개</b>
        <small>팀원만 볼 수 있어요.</small>
      </div>
    );
  if (name === "Menu")
    return (
      <div className="mini menu-sample">
        <strong>
          최신순 <Check size={16} aria-hidden />
        </strong>
        <span>이름순</span>
      </div>
    );
  if (name === "Table")
    return (
      <Kit.Table
        caption="작업 현황"
        headers={["작업", "상태"]}
        rows={[["기획", "완료"]]}
      />
    );
  if (name === "DateRangePicker")
    return (
      <div className="mini">
        <b>조회 기간</b>
        <span>12월 1일 – 12월 21일</span>
      </div>
    );
  if (name === "CheckboxGroup")
    return (
      <div className="mini">
        <Kit.CheckboxGroup
          label="알림 채널"
          items={["문자", "앱 푸시"]}
          checkedValues={["문자"]}
          onCheckedChange={() => {}}
        />
      </div>
    );
  if (name === "Card") return <CardSample />;
  if (name === "Thumbnail")
    return <Kit.Thumbnail alt="" ratio="wide" duration="02:18" />;
  if (name === "TextArea")
    return (
      <Kit.TextArea label="소개" rows={2} placeholder="소개를 적어 주세요" />
    );
  if (name === "FallbackView")
    return <Kit.FallbackView title="저장한 글이 없어요" />;
  return <El {...item.props} />;
}
function CardSample() {
  return <Kit.Card title="여름 산책" ratio="wide" />;
}
const pointer = (
  <MousePointer2
    className="cursor"
    fill="var(--roots-ink)"
    color="var(--roots-surface)"
    strokeWidth={2}
    size={36}
  />
);
const demos: Record<string, ReactNode> = {
  Button: (
    <div className="pointer-demo">
      <Button icon="plus" size="xlarge">
        추가하기
      </Button>
      {pointer}
    </div>
  ),
  Switch: (
    <div className="lineup">
      <Switch label="켜짐" defaultChecked />
      <Switch label="꺼짐" />
    </div>
  ),
  TextField: (
    <div className="mockText">
      <TextField label="이름" defaultValue="홍길동" readOnly />
      <i />
    </div>
  ),
  Checkbox: (
    <div className="padded">
      <Checkbox label="서비스 이용약관 동의" defaultChecked />
    </div>
  ),
  Badge: (
    <div className="badge-set">
      <Badge tone="success" dot>
        활성
      </Badge>
      <Badge tone="info">NEW</Badge>
      <Badge tone="danger">오류</Badge>
    </div>
  ),
  Tabs: (
    <div className="padded">
      <Tabs
        label="탭"
        items={["전체", "진행 중", "완료"]}
        panels={["", "", ""]}
      />
    </div>
  ),
  Radio: (
    <div className="lineup">
      <Radio label="개인" name="ex" defaultChecked />
      <Radio label="팀" name="ex" />
    </div>
  ),
  Select: <Select label="공개 범위" options={["전체 공개"]} />,
  Progress: (
    <div className="prog">
      <b>업로드 중</b>
      <span>64%</span>
      <Progress value={64} label="업로드" />
    </div>
  ),
  Stack: (
    <Stack gap={8}>
      <Badge tone="neutral">기획</Badge>
      <Badge tone="neutral">디자인</Badge>
      <Badge tone="neutral">개발</Badge>
    </Stack>
  ),
  Slider: (
    <div className="padded">
      <Slider label="음량" defaultValue={48} />
    </div>
  ),
  Avatar: (
    <div className="avatars">
      {["김", "이", "박", "정"].map((x, i) => (
        <Avatar
          key={x}
          name={x}
          tone={(["info", "success", "warning", "danger"] as const)[i]}
        />
      ))}
    </div>
  ),
  SearchField: <SearchField placeholder="검색어를 입력하세요" />,
  FormField: <FormField label="이메일" placeholder="name@example.com" />,
  Notice: <Notice tone="success">저장을 완료했어요.</Notice>,
  SettingRow: (
    <div className="padded">
      <SettingRow label="푸시 알림" defaultChecked />
    </div>
  ),
  NotificationSettings: (
    <div className="mini">
      <span>
        <Bell size={16} />
        댓글 알림
        <Switch label="댓글" defaultChecked />
      </span>
      <span>
        <Mail size={16} />새 소식
        <Switch label="메일" />
      </span>
    </div>
  ),
  SettingsLayout: (
    <div className="mini wire">
      <i />
      <i />
      <i />
      <i />
    </div>
  ),
  SettingsPage: (
    <div className="mini">
      <b>알림 설정</b>
      <SettingRow label="새 소식" defaultChecked />
      <Button size="small" block>
        저장하기
      </Button>
    </div>
  ),
};
export function Sample({ name }: { name: string }) {
  return (
    <div aria-hidden inert className={"sample art-" + name}>
      <div>{demos[name] ?? <ExtraSample name={name} />}</div>
    </div>
  );
}
