# Tooltip · 툴팁

Roots 0.9.0 · Molecules · Presentation

마우스나 키보드로 접근할 때 짧은 설명을 제공합니다. 버튼의 이름을 보충하는 문장을 넣으세요.

필수 지시를 툴팁에만 두지 마세요.

**접근성** · 포커스와 터치로 열고 Esc로 닫습니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { Tooltip } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Tooltip label={"단축키"} placement={"top"}>{"검색 열기 · ⌘ K"}</Tooltip>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Tooltip) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
