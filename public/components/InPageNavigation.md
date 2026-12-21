# InPageNavigation · 본문 목차

Roots 0.11.0 · Molecules · Roots

본문 제목으로 이동하고 읽고 있는 위치를 표시합니다. 각 제목에 고유한 id와 tabIndex를 지정하세요. 고정 헤더 높이는 offset으로 맞춥니다.

다른 문서로 이동하는 메뉴에는 사용하지 마세요.

## 디자인

- 구성 · 절 목록 / 현재 절 / 이동 대상
- 형태 · 단독 목차와 다른 탐색 영역 안에 넣는 embedded 구성을 지원합니다.
- 상태 · 처음 / 스크롤 / 직접 이동
- 동작과 표시 · 링크를 누르면 같은 문서 안의 해당 제목으로 이동합니다.
- 위계 · 본문에 나타나는 순서와 목차를 맞추고 현재 절만 강조합니다.
- 간격 · 고정 헤더 높이를 offset에 반영해 도착한 제목이 가려지지 않게 합니다.
- 적용 · 각 제목의 고유 ID와 목차 항목을 한 쌍으로 관리합니다.

**접근성** · 이동한 제목으로 초점을 옮기고 현재 절에는 aria-current를 지정합니다.

## React

```tsx
import { InPageNavigation } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <><InPageNavigation label={"이 페이지에서"} items={["사용 기준","접근성","조합 관계"]} ids={["example-usage","example-access","example-related"]} /><h2 tabIndex={-1} id="example-usage">사용 기준</h2><h2 tabIndex={-1} id="example-access">접근성</h2><h2 tabIndex={-1} id="example-related">조합 관계</h2></>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/InPageNavigation) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
