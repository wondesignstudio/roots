# FramedStyle · 선택 프레임

Roots 0.9.0 · Molecules · Selection And Input

관련 정보를 묶고 전체 영역을 선택합니다. 선택 단위마다 제목과 요약을 제공합니다.

내부에 다른 버튼을 중첩하지 마세요.

**접근성** · 프레임 전체가 하나의 토글 버튼입니다.

## React

```tsx
import { useState } from "react"
import { FramedStyle } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(true)
  return <FramedStyle onSelectedChange={setValue} title={"주간 요약"} description={"매주 월요일에 보내 드려요."} selected={value} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FramedStyle) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
