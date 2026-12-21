# Roots

한국어로 탐색하고 React로 조합하는 디자인 시스템입니다. 사람과 AI가 같은 81개 컴포넌트의 구현, 사용 예제, 디자인 토큰을 참고할 수 있습니다.

[컴포넌트 둘러보기](https://wondesignstudio.github.io/roots/#/components) · [파운데이션](https://wondesignstudio.github.io/roots/#/foundation) · [AI 가이드](https://wondesignstudio.github.io/roots/#/guide) · [English AI index](public/llms.txt)

## AI에 바로 전달하기

> https://raw.githubusercontent.com/wondesignstudio/roots/main/public/llms-full.txt 를 읽고 Roots로 알림 설정 화면을 만들어 줘. 기존 브랜드를 유지하고 SettingsPage 예제에서 시작해 줘. 모바일과 데스크톱에서 저장 실패와 재시도까지 확인해 줘.

웹을 읽지 못하는 도구에는 [통합 TXT](public/llms-full.txt)를 첨부하세요. [전체 자료 ZIP](https://wondesignstudio.github.io/roots/roots-ai-0.11.1.zip)에는 예제, 규격, 원본 JSON과 사용 문서가 포함됩니다. 코드 도구에서는 [선택적 Roots 스킬](skills/roots/SKILL.md)을 사용할 수 있습니다.

## v0.11.1 · 선택 상태 표시

선택값이 없는 라디오 그룹은 빈 원으로 표시합니다. 일부 선택 표시는 체크박스에만 적용합니다.

## v0.11.0 · 컴포넌트 가이드와 상태 색상

[Button](https://wondesignstudio.github.io/roots/#/Button/hierarchy) 등 81개 상세 페이지에서 구성, 우선순위, 간격과 적용 조건을 확인하고 목차 링크를 공유할 수 있습니다. 같은 기준을 registry.json의 design과 개별 Markdown에 담았습니다.

[Checkbox](https://wondesignstudio.github.io/roots/#/Checkbox)에는 크기, 굵기, 행 전체 선택과 일부 선택을 추가했습니다. [Card](https://wondesignstudio.github.io/roots/#/Card/radius)와 ListCard의 안쪽 모서리는 바깥 반경에서 여백을 뺍니다. 단독 썸네일은 12px입니다.

[Notice](https://wondesignstudio.github.io/roots/#/Notice)와 Badge에서 정보, 완료, 주의, 오류를 구분합니다. 제목은 title, 후속 행동은 actionLabel과 onAction, 닫기는 onClose로 설정합니다. 기존에 danger, success, warning을 중립색으로 사용했다면 실제 의미에 맞게 neutral 또는 기본 동작 색상으로 변경하세요.

## v0.10.3 · 다크네이비와 Snackbar

[Snackbar](https://wondesignstudio.github.io/roots/#/Snackbar)는 데스크톱에서 440px, 작은 화면에서 좌우 여백을 16px씩 둡니다. 알림이 길면 실행 취소와 닫기가 함께 다음 줄 오른쪽에 표시됩니다. Toast는 문구 길이에 맞춰 표시합니다.

가장 어두운 색은 블랙에 가까운 다크네이비 `#0E1015`입니다. 본문, 버튼, 배경, 외곽선에는 역할별 토큰을 사용합니다. 그림자와 팝업 뒤 배경에도 순수 검정을 쓰지 않습니다. [색상표](https://wondesignstudio.github.io/roots/#/foundation/color)에서 흰색과 네이비 본문의 명암비를 확인하세요.

## v0.10.1 · 입력창 테두리

검색창과 폼을 포함한 기본 입력창과 파일 선택 영역은 1px `line`을 사용합니다. 포커스는 2px `action`, 입력 오류는 2px `danger`로 표시합니다. 대비를 높인 환경에서는 기본 외곽선도 `ink`로 강조합니다. 라벨과 안내 문구를 함께 제공하세요.

## v0.10.0 · 지도, 차트, Google 로그인

[실행 가능한 HTML 예제](https://wondesignstudio.github.io/roots/recipes.html) · [정적 파일 ZIP](https://wondesignstudio.github.io/roots/roots-static.zip)

- [MapMarker](public/components/MapMarker.md)의 kind는 pin 또는 cluster입니다. Leaflet 마커 안에 실제 버튼을 넣고 지도 쪽 키보드 초점을 중복으로 만들지 마세요. 예제의 48px 버튼은 iconSize [48, 48], iconAnchor [24, 24]를 기준으로 합니다.
- [BarChart](public/components/BarChart.md)에서 daily는 date, value, today를 받습니다. comparison은 label, numerator, denominator를 받습니다. 0은 실제 수치, "pending"은 수집 전, null은 누락입니다. 분모가 양수가 아니면 —로 표시합니다.
- 핀과 차트의 상위 요소에서 `--product-data-accent: var(--primary1, #006aff)`를 지정할 수 있습니다. 어두운 배경까지 고려해 선택 핀의 대비를 확인하세요.
- [GoogleSignInButton](public/components/GoogleSignInButton.md)은 서비스의 인증 함수를 onClick으로 받습니다. [Google 공식 규격](https://developers.google.com/identity/branding-guidelines)에 따라 20px 로고 영역, 10px 전용 간격, 좌우 12px, 40px 높이를 사용합니다. 10px은 일반 레이아웃용 간격에 포함하지 않습니다. Google G는 Google의 상표이며 Roots의 MIT 라이선스 대상에서 제외됩니다. [Google Sans](public/GoogleSans-LICENSE.txt)는 OFL 1.1을 따릅니다.

### 정적 HTML에 적용하기

ZIP의 `index.html`을 열어 동작을 확인하세요. 제품에는 `roots.css`를 연결하고 필요한 HTML 조각을 넣습니다. 로고와 영문 폰트는 CSS에 내장했습니다. `demo.js`는 예제 전용입니다.

- `marker.html`에서 선택한 버튼에만 `aria-pressed="true"`를 지정하세요. `data-action`은 preview, zoom, list입니다. `leaflet.js`의 addMarker에 좌표와 name 또는 count를 전달하면 onPreview 또는 onList가 닫을 때 호출할 restore 함수를 받습니다.
- `chart.html`과 `data.json`은 같은 형식의 예제입니다. 데이터를 교체할 때 날짜 목록과 막대를 함께 갱신하세요. 비율은 소수 첫째 자리까지 표시하며 100%를 넘으면 막대만 최대 길이로 제한합니다.
- `google.html` 버튼의 클릭 핸들러에서 요청 시작과 동시에 `disabled = true`와 `aria-busy="true"`를 설정하세요. 완료·실패·취소 시 finally에서 두 상태를 복원하세요. 진행 표시와 결과 안내 예시는 `demo.js`에 있습니다.

## React에서 사용하기

React 18.3 또는 19와 React DOM을 쓰는 ESM 프로젝트에서 실행하세요. 최신 검증본은 [AI 가이드의 React 설치](https://wondesignstudio.github.io/roots/#/guide) 또는 [registry.json](public/registry.json)의 `install` 명령으로 설치합니다. 파일 이름에 빌드 식별자가 들어가므로 기존 프로젝트의 설치 버전은 유지됩니다. 아래 명령은 v0.11.1 릴리스에 고정합니다.

```sh
npm install https://github.com/wondesignstudio/roots/releases/download/v0.11.1/roots-ui-0.11.1.tgz
```

```tsx
import { Button, Stack } from "@roots/ui"
import "@roots/ui/style.css"

export function Actions({ save, cancel }: { save: () => void, cancel: () => void }) {
  return (
    <Stack gap={8} padding={16}>
      <Button variant="soft" tone="neutral" onClick={cancel}>취소</Button>
      <Button onClick={save}>저장하기</Button>
    </Stack>
  )
}
```

스타일은 앱 입구에서 한 번 불러옵니다. 기본적으로 제품 서체를 상속합니다. 문서와 같은 서체를 쓰려면 pretendard@1.3.9를 설치하고 `pretendard/dist/web/variable/pretendardvariable.css`를 가져와 상위 요소에 `font-family: "Pretendard Variable", sans-serif`를 지정하세요. 다크 모드는 상위 요소에 `data-roots-theme="dark"`를 설정합니다.

- **예제** · [버튼](public/components/Button.md) → [설정 행](public/components/SettingRow.md) → [알림 설정 화면](public/components/SettingsPage.md)
- **규격 검사** · `npx --no-install roots-check src`로 적용 경로를 검사합니다. 여백은 `var(--roots-space-16)`처럼 지정합니다.
- **다른 환경** · 일반 웹에는 [CSS 변수](public/tokens.css), 네이티브 디자인에는 [JSON 토큰](public/tokens.json)을 사용합니다. React 컴포넌트는 웹용입니다.
- **코드와 상태** · [전체 목록과 예제](public/registry.json)의 props와 controls는 데모 값입니다. 실제 API는 [소스](src/kit)와 설치한 패키지의 타입 선언을 따릅니다.

## 소스에서 실행하기

Node.js 22.12 이상에서 `npm ci` 후 `npm run dev`로 문서를 엽니다. `npm run build`는 라이브러리와 문서 사이트를 생성합니다. Chromium을 `npx playwright install chromium`으로 준비한 뒤 `npm run verify`, `npm run smoke`로 화면과 독립 설치를 검증합니다.

[설계 기준](DESIGN.md) · [웹 지원 범위](WEB-COVERAGE.md) · [기여 안내](AGENTS.md)

## License

[MIT](LICENSE) © 2026 WonDesignStudio. [Pretendard](public/Pretendard-LICENSE.txt)와 [Lucide](public/Lucide-LICENSE.txt)는 각 라이선스를 따릅니다.
