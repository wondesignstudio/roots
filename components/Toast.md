# Toast · 토스트

Roots 0.9.0 · Molecules · Feedback

짧은 결과를 잠시 표시합니다. 복사 완료처럼 추가 조작이 필요 없는 결과에 사용하세요.

중요한 오류나 확인 요청에는 쓰지 마세요.

**접근성** · 상태 메시지는 포커스를 옮기지 않고 읽힙니다.

## React

```tsx
import { useState } from "react"
import { Toast, Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [open,setOpen] = useState(false)
  return <>
    <Button onClick={()=>setOpen(true)}>토스트 보기</Button>
    <Toast open={open} onClose={()=>setOpen(false)} message={"링크를 복사했어요"} duration={3000} />
  </>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Toast) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
