# Category · 카테고리

Roots 0.9.0 · Molecules · Navigations

같은 영역의 세부 분류를 고릅니다. 하위 분류별로 같은 종류의 콘텐츠를 표시하세요.

서로 다른 페이지를 여는 메뉴로 쓰지 마세요.

**접근성** · 선택 여부와 항목 이름을 전달합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { useState } from "react"
import { Category } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(1)
  return <Category onIndexChange={setValue} label={"관심 분야"} items={["전체","디자인","개발"]} index={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Category) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
