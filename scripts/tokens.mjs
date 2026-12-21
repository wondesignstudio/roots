export const themes = {
  light: {
    canvas: "#ffffff",
    surface: "#ffffff",
    subtle: "#f5f5f5",
    ink: "#191919",
    muted: "#5f5f5f",
    line: "#e2e2e2",
    edge: "#808080",
    action: "#1c1c1c",
    pressed: "#3a3a3a",
    soft: "#ececec",
    onAction: "#ffffff",
    danger: "#131313",
    dangerSoft: "#e4e4e4",
    success: "#2a2a2a",
    successSoft: "#ededed",
    warning: "#3c3c3c",
    warningSoft: "#f1f1f1",
  },
  dark: {
    canvas: "#141414",
    surface: "#1d1d1d",
    subtle: "#292929",
    ink: "#f5f5f5",
    muted: "#b7b7b7",
    line: "#404040",
    edge: "#999999",
    action: "#f1f1f1",
    pressed: "#cfcfcf",
    soft: "#343434",
    onAction: "#151515",
    danger: "#ffffff",
    dangerSoft: "#424242",
    success: "#ededed",
    successSoft: "#353535",
    warning: "#dfdfdf",
    warningSoft: "#303030",
  },
};
export const scales = {
  space: [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 96],
  radius: [0, 4, 8, 12, 16, 20, 24, 999],
  font: [12, 13, 14, 15, 16, 18, 20, 24, 28, 32, 40],
  height: [16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 64],
  stroke: [1, 2, 4],
};

export const motion = {
  feedback: { duration: 160, easing: "ease-out" },
  layout: { duration: 280, easing: "cubic-bezier(0, 0, 0, 1)" },
  spin: { duration: 800, easing: "linear" },
};

// These descriptions are shared by the reference site and machine-readable tokens.
export const usage = {
  space: {
    0: "붙어 있는 표 셀이나 내부 여백이 없는 아이콘 버튼",
    4: "체크와 상태 점, 선택 표시 안쪽",
    8: "아이콘과 문구, 레이블과 입력창 사이",
    12: "서로 관련된 항목이나 작은 카드 안쪽",
    16: "목록 행과 카드 안쪽, 본문과 다음 항목 사이",
    20: "경고창의 제목·본문·버튼 사이, 모바일 화면 좌우",
    24: "대화상자 안쪽과 데스크톱 카드 열 사이",
    28: "모바일 본문 상단과 탭 아래",
    32: "큰 목록의 행 사이와 상단 메뉴 간격",
    36: "넓은 화면에서 도구 모음 위",
    40: "문서 내 소제목 앞과 태블릿 본문 상단",
    48: "작은 데스크톱의 본문 상단",
    56: "넓은 데스크톱의 본문 상단과 좌우",
    64: "모바일 문서 하단, 큰 섹션 사이",
    72: "태블릿 문서 하단",
    80: "작은 데스크톱의 문서 하단",
    96: "넓은 데스크톱의 문서 하단",
  },
  radius: {
    0: "화면에 닿는 시트 하단",
    4: "버전과 키보드 단축키",
    8: "작은 버튼과 목차 항목",
    12: "기본 버튼과 입력창",
    16: "카드와 미리보기 영역",
    20: "경고창과 시트 상단",
    24: "넓은 독립 패널",
    999: "칩, 배지, 원형 아바타",
  },
  stroke: {
    1: "영역 구분선과 기본 외곽선",
    2: "키보드 포커스와 선택 상태",
    4: "오류 입력창의 시작선",
  },
  color: {
    canvas: "문서와 화면의 바탕",
    surface: "카드, 입력창, 팝업의 바탕",
    subtle: "예제 영역과 선택 전 배경",
    ink: "제목과 본문",
    muted: "설명과 보조 정보",
    line: "카드 경계와 구분선",
    edge: "입력창과 선택 요소의 외곽선",
    action: "주요 행동 및 선택 표시",
    pressed: "주요 버튼에 포인터가 올라간 상태",
    soft: "보조 버튼의 배경",
    onAction: "주요 버튼의 글자와 아이콘",
    danger: "오류 문구와 위험한 행동",
    dangerSoft: "오류 안내의 배경",
    success: "완료 문구와 체크 아이콘",
    successSoft: "완료 안내의 배경",
    warning: "주의 문구와 상태 아이콘",
    warningSoft: "주의 안내의 배경",
  },
};
export const weights = [400, 500, 550, 600, 650, 700, 750, 800];
export const typeRoles = [
  ["문서 제목", 40, 52, 750],
  ["모바일 제목", 32, 40, 750],
  ["큰 섹션", 28, 36, 700],
  ["섹션 제목", 24, 32, 700],
  ["카드 제목", 20, 28, 700],
  ["소개 문장", 18, 28, 400],
  ["본문", 16, 24, 400],
  ["탭", 15, 24, 650],
  ["도움말", 14, 20, 500],
  ["진행 단계", 13, 20, 500],
  ["버전", 12, 16, 550],
];
export const effects = {
  shadowLow: "0 1px 4px #0002",
  shadowRaised: "0 4px 12px #00000012",
  shadowOverlay: "0 8px 24px #00000024",
  scrim: "#0006",
  focusHalo:
    "0 0 0 var(--roots-stroke-2) var(--roots-action), 0 0 0 calc(var(--roots-stroke-2) + var(--roots-space-4)) color-mix(in srgb, var(--roots-action) 10%, transparent)",
};
export const layout = {
  header: 72,
  headerCompact: 64,
  rail: 260,
  railCompact: 228,
  content: 1200,
  reading: 820,
  preview: 440,
  previewNarrow: 216,
  sheet: 640,
};
export const controlSizes = { small: 32, medium: 40, large: 48, xlarge: 56 };

// Absolute sRGB primitives. Keep UI roles independent from media or brand colors.
export const ramps = {
  red: "FFF2F0 FFE2DE FFC6C0 FFA299 FA746B EF4944 D72D2D B42025 921D24 761B23",
  orange:
    "FFF4EB FFE6D0 FFCEA8 FFAD72 FF883E F96718 DA4A08 B3370A 8F2D11 712710",
  amber:
    "FFFAEB FFF1C8 FFE287 FFCE52 FFB925 F09A09 CC7103 A55107 863E0D 6D330D",
  lime: "F6FCEB E8F9C9 D2EF96 B3E357 92CD2E 71AF14 528A0B 406B0E 365511 2A4512",
  green:
    "ECFCF1 D5F8E1 B0EFC8 7FE0AA 45CA86 20B16C 118D54 0D6D44 105739 104731",
  teal: "ECFCF9 CBF7EF 99EEE2 58DFCC 28C7B4 0EAC9D 07877D 086C66 0C5653 0B4343",
  cyan: "EBFBFF CEF4FB A0E7F5 64D5EB 26BBD9 0C9FBE 057F9C 0A657F 0D5068 0F4056",
  blue: "EFF6FF DBEBFF BCD9FF 8BBEFF 569AFF 307BFA 1E5DE5 1C48B9 1C3B90 172F68",
  indigo:
    "F0F3FF E1E6FF C9D2FF A6B4FF 818EFC 6067EF 4847D8 3A36B5 322F91 2B2B70",
  violet:
    "F6F3FF ECE6FF DDD0FF C4AEFF A885FF 8C5AF5 763BE2 612ABA 502598 41217B",
  purple:
    "FCF2FF F6E3FF EFC8FF E0A2FF CD73FA B54BED 9B2DD2 7F22AE 691E8C 531B70",
  pink: "FFF1F7 FFDEEE FFC3E0 FF99C8 FB66AC ED408F D52172 AF175C 90184F 751740",
};
export const palette = Object.fromEntries(
  Object.entries(ramps).map(([name, row]) => [
    name,
    Object.fromEntries(
      row
        .split(" ")
        .map((hex, i) => [i === 0 ? 50 : i * 100, "#" + hex.toLowerCase()]),
    ),
  ]),
);
