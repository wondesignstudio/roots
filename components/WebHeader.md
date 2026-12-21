# WebHeader · 웹 헤더

Roots 0.11.1 · Organisms · Roots

서비스 이름과 하위 메뉴를 한 줄에 둡니다. 좁은 영역에서는 메뉴 버튼으로 전환합니다. 브랜드 링크와 각 그룹의 경로를 제품 라우터에 맞추고 current에는 현재 주소를 전달하세요.

뒤로 가기가 중심인 화면은 TopNavigation을 사용하세요.

## 디자인

- 구성 · 홈 링크 / 메뉴 그룹 / 하위 경로
- 형태 · 넓은 화면에서는 메뉴를 가로로 펼치고 좁은 화면에서는 메뉴 버튼으로 전환합니다.
- 상태 · 넓은 화면 / 접힌 메뉴 / 펼친 메뉴
- 동작과 표시 · 브랜드는 홈으로 연결하고 그룹은 하위 메뉴를 엽니다.
- 위계 · 전체 제품을 오가는 목적지만 첫 단계에 둡니다.
- 간격 · 좁아지면 메뉴를 접고 브랜드와 열기 버튼의 자리를 남깁니다.
- 적용 · 브랜드, 홈 주소와 현재 경로를 제품 라우터에 맞춥니다.

**접근성** · Tab으로 이동합니다. Esc로 하위 메뉴부터 닫고 해당 버튼으로 돌아갑니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { WebHeader } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <WebHeader brand={"Roots"} homeHref={"#/components"} label={"제품 탐색"} groups={[{"title":"기본 요소","links":[{"label":"버튼","href":"#/Button"},{"label":"스위치","href":"#/Switch"}]},{"title":"콘텐츠","links":[{"label":"카드","href":"#/Card"},{"label":"썸네일","href":"#/Thumbnail"}]}]} current={"#/Button"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/WebHeader) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
