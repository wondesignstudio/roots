# Popover · 팝오버

Roots 0.9.0 · Molecules · Presentation

기준 버튼 가까이에 보충 설명을 펼칩니다. 본문의 흐름을 유지하면서 설명이 필요할 때 씁니다.

반드시 확인할 내용은 Alert를 사용하세요.

**접근성** · 포커스를 안내 영역으로 옮기고 Esc로 복귀합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { Popover } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Popover label={"공유 범위"} title={"팀에 공개"}>{"같은 팀의 구성원만 열람할 수 있어요."}</Popover>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Popover) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
