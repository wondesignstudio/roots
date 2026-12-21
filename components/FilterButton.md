# FilterButton · 필터 버튼

Roots 0.11.1 · Atoms · Selection And Input

적용된 조건 수를 표시하고 필터를 엽니다. 선택한 개수와 필터 패널을 연결하세요.

버튼만 보고도 어떤 조건인지 알 수 있게 하세요.

## 디자인

- 구성 · 조건 이름 / 적용 수 / 펼침 표시
- 상태 · 미적용 / 열림 / 적용 / 잠금
- 동작과 표시 · 개수와 이름을 포함한 버튼 전체가 조건 선택을 엽니다.
- 위계 · 필터 종류와 적용 개수를 구분하고 상세 조건은 열린 영역에 둡니다.
- 간격 · 두 자리 개수에서도 조건 이름이 가려지지 않게 합니다.
- 적용 · 작성 중인 조건이 아닌 실제 적용된 개수를 count에 반영합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/FilterButton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
