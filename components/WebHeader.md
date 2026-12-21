# WebHeader · 웹 헤더

Roots 0.9.0 · Organisms · Roots

서비스 이름과 하위 메뉴를 한 줄에 둡니다. 좁은 영역에서는 메뉴 버튼으로 전환합니다. 브랜드 링크와 각 그룹의 경로를 제품 라우터에 맞추고 current에는 현재 주소를 전달하세요.

뒤로 가기가 중심인 화면은 TopNavigation을 사용하세요.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/WebHeader) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
