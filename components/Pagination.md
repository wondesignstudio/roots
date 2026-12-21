# Pagination · 페이지 이동

Roots 0.9.0 · Molecules · Navigations

번호나 화살표로 결과 페이지를 이동합니다. 페이지 번호는 1부터 시작합니다.

처음과 마지막에서 범위를 넘기지 않습니다.

**접근성** · 현재 페이지와 비활성 이동 버튼을 구분합니다.

**함께 쓰는 요소** · [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md), [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { useState } from "react"
import { Pagination } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(2)
  return <Pagination onPageChange={setValue} total={7} page={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Pagination) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
