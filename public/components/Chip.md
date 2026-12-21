# Chip · 칩

Roots 0.9.0 · Atoms · Actions

키워드 하나를 선택하거나 해제합니다. 여러 관심사를 독립적으로 고를 때 사용하세요.

읽기 전용 상태는 Badge를 쓰세요.

**접근성** · 선택 여부를 aria-pressed로 전달합니다.

## React

```tsx
import { useState } from "react"
import { Chip } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(false)
  return <Chip onSelectedChange={setValue} label={"관심 주제"} selected={value} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Chip) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
