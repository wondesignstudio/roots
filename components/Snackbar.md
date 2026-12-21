# Snackbar · 스낵바

Roots 0.9.0 · Molecules · Feedback

작업 결과와 되돌릴 행동을 함께 제공합니다. 결과와 실행 취소를 한 줄로 연결하세요.

결정이 필요한 작업을 자동으로 닫지 마세요.

**접근성** · 기본값은 수동 닫기이고 Esc와 닫기 버튼을 지원합니다.

**함께 쓰는 요소** · [TextButton](https://wondesignstudio.github.io/roots/components/TextButton.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { useState } from "react"
import { Snackbar, Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [open,setOpen] = useState(false)
  return <>
    <Button onClick={()=>setOpen(true)}>스낵바 보기</Button>
    <Snackbar open={open} onClose={()=>setOpen(false)} onAction={()=>console.log("실행 취소")} message={"목록에서 삭제했어요"} actionLabel={"실행 취소"} />
  </>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Snackbar) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
