# FilterButton · 필터 버튼

Roots 0.9.0 · Atoms · Selection And Input

적용된 조건 수를 표시하고 필터를 엽니다. 선택한 개수와 필터 패널을 연결하세요.

버튼만 보고도 어떤 조건인지 알 수 있게 하세요.

**접근성** · 조건 개수와 펼침 상태를 실제 상태에 맞추세요.

## React

```tsx
import { useState } from "react"
import { FilterButton, BottomSheet, Chip, Stack } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [open,setOpen] = useState(false)
  const [count,setCount] = useState(2)
  return <>
    <FilterButton expanded={open} onAction={()=>setOpen(true)} label={"지역"} count={count} disabled={false} />
    <BottomSheet open={open} title="지역 필터" confirmLabel="닫기" onClose={()=>setOpen(false)}>
      <Stack>{[0,1,2,3].map(n=>
        <Chip key={n} label={n ? n+"곳" : "전체"} selected={count===n} onSelectedChange={()=>setCount(n)} />
      )}</Stack>
    </BottomSheet>
  </>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FilterButton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
