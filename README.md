# Roots

한국어로 탐색하고 React로 조합하는 디자인 시스템입니다. 사람과 AI가 같은 78개 컴포넌트의 구현, 사용 예제, 디자인 토큰을 참고할 수 있습니다.

[컴포넌트 둘러보기](https://wondesignstudio.github.io/roots/#/components) · [파운데이션](https://wondesignstudio.github.io/roots/#/foundation) · [AI 가이드](https://wondesignstudio.github.io/roots/#/guide) · [English AI index](public/llms.txt)

## AI에 바로 전달하기

> https://raw.githubusercontent.com/wondesignstudio/roots/main/public/llms-full.txt 를 읽고 Roots로 알림 설정 화면을 만들어 줘. 기존 브랜드를 유지하고 SettingsPage 예제에서 시작해 줘. 모바일과 데스크톱에서 저장 실패와 재시도까지 확인해 줘.

웹을 읽지 못하는 도구에는 [통합 TXT](public/llms-full.txt)를 첨부하세요. [전체 자료 ZIP](https://wondesignstudio.github.io/roots/roots-ai-0.9.0.zip)에는 예제, 규격, 원본 JSON과 사용 문서가 포함됩니다. 코드 도구에서는 [선택적 Roots 스킬](skills/roots/SKILL.md)을 사용할 수 있습니다.

## React에서 사용하기

React 18.3 또는 19와 React DOM을 쓰는 ESM 프로젝트에서 실행하세요. 최신 검증본은 [AI 가이드의 React 설치](https://wondesignstudio.github.io/roots/#/guide) 또는 [registry.json](public/registry.json)의 `install` 명령으로 설치합니다. 파일 이름에 빌드 식별자가 들어가므로 기존 프로젝트의 설치 버전은 유지됩니다. 아래 명령은 v0.9.0 릴리스에 고정합니다.

```sh
npm install https://github.com/wondesignstudio/roots/releases/download/v0.9.0/roots-ui-0.9.0.tgz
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
