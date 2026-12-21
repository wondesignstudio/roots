# Roots 웹 컴포넌트 검토

2026-12-22 · v0.11.0

## 지금 사용할 수 있는 범위

[원티드 몽타주](https://montage.wanted.co.kr/docs/components) 공개 목록 54개 역할에 Roots 항목이 있다. Roots 자체 확장은 27개로 총 81개다. 각 컴포넌트의 세부 옵션이나 플랫폼별 동작은 서로 다를 수 있다.

### 상세 문서 비교

공개된 54개 디자인 문서의 2단계 제목을 기준으로 구성과 사용법은 각 54개, 변형은 50개, 크기는 34개, 상태는 28개, 사용자 지정은 24개에서 확인했다. 클릭 영역, 위계, 간격은 각각 5개 문서에서 독립 항목으로 다룬다. 다른 제목 아래 포함된 내용은 집계하지 않았다.

- [Checkbox](https://montage.wanted.co.kr/docs/components/selection-and-input/checkbox/design)의 선택 범위와 [Button](https://montage.wanted.co.kr/docs/components/actions/button/design)의 위계처럼 요소별로 결정해야 할 항목을 Roots의 design 필드에 기록했다. 읽기 전용 요소는 표시 방법을 다룬다.
- [의미별 색상](https://montage.wanted.co.kr/docs/foundations/base-material/colors/semantic)과 [Section message](https://montage.wanted.co.kr/docs/components/feedback/section-message/design)를 참고해 글자와 아이콘, 면, 선에 역할을 부여했다. Roots는 기본 동작을 네이비로 유지하고 상태가 있을 때만 의미색을 쓴다.
- Notice에 선택형 제목, 하단 행동과 닫기를 추가했다. 실제 처리와 표시 여부는 제품이 제어한다. 날짜와 시간 입력은 운영체제의 선택기를 사용한다.

[KRDS 컴포넌트](https://www.krds.go.kr/html/site/component/component_summary.html)의 모바일 분류를 제외한 47개 항목을 Roots의 공개 API, 예제와 문서 사이트 구현에 대조했다. 이 표는 역할 단위의 기능 검토다. KRDS 준수 인증이나 개별 지침 전체의 합격 여부를 뜻하지 않는다.

**제공 32개 · 조합 9개 · 제품 6개**

- 제공은 Roots에서 주요 기능을 직접 가져올 수 있는 항목이다.
- 조합은 HTML 또는 기존 Roots 요소의 조합으로 구현할 수 있다.
- 제품은 개별 서비스나 플랫폼이 주로 담당한다.

## 공용 컴포넌트와 제품의 경계

- 문서 사이트의 왼쪽 메뉴와 모바일 서랍에서 SideNavigation을 사용한다. 파운데이션 목차는 InPageNavigation으로 현재 위치를 표시한다. WebHeader는 좁아지면 접히는 2단 탐색의 예제다.
- DataGrid는 행을 선택하고 정렬하거나 수정하기 위한 표다. 모바일에서는 필드 이름을 반복해 가로 이동 없이 한 행씩 읽는다. 서버 검색, 대량 데이터 가상화와 고정 열이 필요한 경우에는 별도 검토한다.
- FileUpload는 파일별 전송을 처리한다. 실제 저장, 권한, 파일 검증과 삭제 정책은 서버에서 결정한다. 문서의 전송 결과는 연습용이다.
- 예약 가능일과 일정, 안내 완료 기록은 제품 데이터로 연결한다. 날짜 예제는 동작 확인용이다.

## 이번 변경의 근거

- [원티드 Thumbnail](https://montage.wanted.co.kr/docs/components/contents/thumbnail/design)과 [당근 Image Frame](https://seed-design.io/components/image-frame)의 대체 상태를 참고했다. Roots는 기존 Lucide 이미지 아이콘과 무채색 역할 토큰을 사용한다.
- KRDS의 본문 건너뛰기, 링크, 날짜 입력과 [당근 SEED의 CheckboxGroup](https://seed-design.io/react/components/checkbox)을 검토해 SkipLink, Link, DateRangePicker, CheckboxGroup을 추가했다.

## 역할별 대조

| KRDS 항목 | Roots 상태 | 구현 및 남은 범위 |
| --- | --- | --- |
| [공식 배너](https://www.krds.go.kr/html/site/component/component_02_01.html) | 제품 | 공공기관 서비스에 해당할 때만 공식 표시를 검토한다. |
| [운영기관 식별자](https://www.krds.go.kr/html/site/component/component_02_02.html) | 제품 | 기관명과 신원 표시는 서비스 운영 주체가 제공한다. |
| [헤더](https://www.krds.go.kr/html/site/component/component_02_03.html) | 제공 | WebHeader에 서비스 이름, 홈 경로와 그룹별 링크를 넣는다. 하위 화면에는 TopNavigation을 쓸 수 있다. |
| [푸터](https://www.krds.go.kr/html/site/component/component_02_04.html) | 조합 | footer 안에 Link와 로고, 정책 문구를 배치한다. |
| [건너뛰기 링크](https://www.krds.go.kr/html/site/component/component_03_01.html) | 제공 | SkipLink를 첫 요소로 두고 본문에 포커스를 옮긴다. |
| [메인 메뉴](https://www.krds.go.kr/html/site/component/component_03_02.html) | 제공 | WebHeader의 펼침 메뉴를 사용한다. 좁은 영역에서 전체 메뉴를 접고 Esc로 단계별로 닫는다. |
| [브레드크럼](https://www.krds.go.kr/html/site/component/component_03_03.html) | 제공 | Breadcrumb에 상위 경로와 현재 위치를 연결한다. |
| [사이드 메뉴](https://www.krds.go.kr/html/site/component/component_03_04.html) | 제공 | SideNavigation으로 범주를 접거나 펼친다. 현재 주소가 바뀌면 해당 범주를 연다. |
| [콘텐츠 내 탐색](https://www.krds.go.kr/html/site/component/component_03_05.html) | 제공 | InPageNavigation이 제목으로 이동하고 스크롤 위치에 맞춰 현재 절을 표시한다. |
| [페이지네이션](https://www.krds.go.kr/html/site/component/component_03_06.html) | 제공 | Pagination으로 페이지를 바꾼다. 데이터 로딩은 호출자가 담당한다. |
| [구조화 목록](https://www.krds.go.kr/html/site/component/component_04_01.html) | 조합 | ListCard, ListCell, Stack을 목록 마크업 안에 배치한다. |
| [긴급 공지](https://www.krds.go.kr/html/site/component/component_04_02.html) | 조합 | Notice와 Link를 사용하고 게시 기간 및 해제 정책은 서비스가 처리한다. |
| [달력](https://www.krds.go.kr/html/site/component/component_04_03.html) | 제공 | Calendar가 월 이동, 요일 시작점, 일정, 날짜 선택과 선택 제외일을 지원한다. |
| [디스클로저](https://www.krds.go.kr/html/site/component/component_04_04.html) | 조합 | 접기와 펼치기는 Accordion 또는 HTML details로 처리한다. |
| [모달](https://www.krds.go.kr/html/site/component/component_04_05.html) | 제공 | Popup과 Alert로 대화창, 확인과 취소를 지원한다. |
| [배지](https://www.krds.go.kr/html/site/component/component_04_06.html) | 제공 | Badge로 상태와 개수를 표시한다. |
| [아코디언](https://www.krds.go.kr/html/site/component/component_04_07.html) | 제공 | Accordion으로 한 영역씩 펼치거나 닫는다. |
| [이미지](https://www.krds.go.kr/html/site/component/component_04_08.html) | 제공 | Thumbnail이 원본과 대체 표시를 처리한다. 자유 비율 본문에는 HTML img도 쓸 수 있다. |
| [캐러셀](https://www.krds.go.kr/html/site/component/component_04_09.html) | 제공 | Carousel에서 스와이프, 이전·다음 버튼과 방향키를 사용한다. |
| [탭](https://www.krds.go.kr/html/site/component/component_04_10.html) | 제공 | Tabs의 패널과 선택 상태를 연결한다. |
| [표](https://www.krds.go.kr/html/site/component/component_04_11.html) | 제공 | 간단한 조회는 Table로, 행 편집과 선택, 정렬 및 페이지 이동은 DataGrid로 처리한다. |
| [텍스트 목록](https://www.krds.go.kr/html/site/component/component_04_13.html) | 조합 | ul, ol, dl과 간격 변수를 사용한다. |
| [파비콘](https://www.krds.go.kr/html/site/component/component_04_14.html) | 제품 | HTML 문서의 아이콘 파일을 브랜드에 맞게 설정한다. |
| [링크](https://www.krds.go.kr/html/site/component/component_05_01.html) | 제공 | Link로 경로 이동과 새 탭 안내를 처리한다. |
| [버튼](https://www.krds.go.kr/html/site/component/component_05_02.html) | 제공 | Button과 IconButton으로 작업을 실행한다. |
| [플로팅](https://www.krds.go.kr/html/site/component/component_05_03.html) | 조합 | Button을 화면에 배치하고 가림, 하단 여백과 키보드 위치를 확인한다. |
| [라디오 버튼](https://www.krds.go.kr/html/site/component/component_06_01.html) | 제공 | Radio와 RadioGroup으로 단일 선택을 구현한다. |
| [체크박스](https://www.krds.go.kr/html/site/component/component_06_02.html) | 제공 | Checkbox와 CheckboxGroup으로 복수 선택을 구현한다. |
| [셀렉트](https://www.krds.go.kr/html/site/component/component_06_03.html) | 제공 | Select는 기본 단일 선택을 제공한다. 검색이 필요하면 Autocomplete를 검토한다. |
| [태그](https://www.krds.go.kr/html/site/component/component_06_04.html) | 제공 | TagInput으로 값을 추가하고 삭제한다. 중복과 개수 제한을 안내한다. |
| [토글 스위치](https://www.krds.go.kr/html/site/component/component_06_07.html) | 제공 | Switch로 켜고 끄는 상태를 표시한다. |
| [단계 표시기](https://www.krds.go.kr/html/site/component/component_07_01.html) | 제공 | ProgressTracker로 현재 단계를 알린다. |
| [스피너](https://www.krds.go.kr/html/site/component/component_07_02.html) | 제공 | Loading으로 처리 중임을 알린다. |
| [도움 패널](https://www.krds.go.kr/html/site/component/component_08_01.html) | 조합 | Popup 또는 별도 영역 안에 제목, 본문과 Link를 배치한다. |
| [따라하기 패널](https://www.krds.go.kr/html/site/component/component_08_02.html) | 제공 | CoachMark에 단계별 대상과 설명을 넣는다. 제품에서 onFinish의 결과를 저장한다. |
| [맥락적 도움말](https://www.krds.go.kr/html/site/component/component_08_03.html) | 조합 | IconButton과 Popover를 적절히 선택해 도움말을 연결한다. |
| [코치마크](https://www.krds.go.kr/html/site/component/component_08_04.html) | 제공 | CoachMark로 대상을 강조하고 단계 이동과 건너뛰기를 제공한다. 종료하면 시작 버튼에 초점이 돌아간다. |
| [툴팁](https://www.krds.go.kr/html/site/component/component_08_05.html) | 제공 | Tooltip으로 짧은 보충 정보를 표시한다. |
| [음성지원](https://www.krds.go.kr/html/site/component/component_08_06.html) | 제품 | 음성 엔진, 재생 및 기기별 지원 정책이 필요하다. |
| [날짜 입력 필드](https://www.krds.go.kr/html/site/component/component_09_01.html) | 제공 | DatePicker와 DateRangePicker로 날짜 및 기간을 받는다. |
| [텍스트 영역](https://www.krds.go.kr/html/site/component/component_09_02.html) | 제공 | TextArea로 여러 줄의 입력을 받는다. |
| [텍스트 입력 필드](https://www.krds.go.kr/html/site/component/component_09_03.html) | 제공 | TextField, PasswordField, FormField로 입력과 안내를 연결한다. |
| [파일 업로드](https://www.krds.go.kr/html/site/component/component_09_04.html) | 제공 | FileUpload와 multipartUpload로 전송과 취소, 진행률, 실패 후 재시도를 구현한다. |
| [언어 변경](https://www.krds.go.kr/html/site/component/component_10_01.html) | 조합 | Select에 제품의 번역 리소스 및 언어 전환 라우팅을 연결한다. |
| [화면 크기 조정](https://www.krds.go.kr/html/site/component/component_10_02.html) | 제품 | 브라우저 확대는 검증했다. 서비스 자체 배율 설정은 제공하지 않는다. |
| [접근 가능한 미디어](https://www.krds.go.kr/html/site/component/component_11_01.html) | 제품 | 자막, 대본과 플레이어 제어는 서비스가 준비한다. PlayBadge는 시간 표시만 맡는다. |
| [숨긴 콘텐츠](https://www.krds.go.kr/html/site/component/component_11_02.html) | 제공 | VisuallyHidden으로 화면 읽기용 문구를 제공한다. |
