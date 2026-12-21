# PaginationDots · 페이지 표시 점

Roots 0.9.0 · Molecules · Navigations

점으로 슬라이드 위치를 확인하고 이동합니다. 짧은 갤러리에 사용하세요.

많은 페이지를 한 번에 나열하지 마세요.

**접근성** · 위치마다 순서를 나타내는 버튼 이름을 제공합니다.

## React

```tsx
import { useState } from "react"
import { PaginationDots } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(1)
  return <PaginationDots onPageChange={setValue} total={5} page={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PaginationDots) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
