# Accordion · 아코디언

Roots 0.9.0 · Molecules · Contents

제목을 눌러 관련 내용을 펼치거나 접습니다. 자주 묻는 질문처럼 독립적인 설명을 묶으세요.

확인해야 할 핵심 조건을 숨기지 마세요.

**접근성** · 제목 버튼이 펼침 여부와 연결된 영역을 알려줍니다.

## React

```tsx
import { useState } from "react"
import { Accordion } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(false)
  return <Accordion onOpenChange={setValue} title={"결제 영수증은 어디서 받나요?"} open={value} disabled={false}>{"내 정보에서 결제 내역을 열고 영수증을 선택하세요."}</Accordion>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Accordion) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
