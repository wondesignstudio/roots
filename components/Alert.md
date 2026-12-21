# Alert · 확인 경고창

Roots 0.9.0 · Organisms · Feedback

중요한 결정을 진행 전에 확인합니다. 행동의 결과를 구체적으로 설명하세요.

단순 안내에는 Notice를 사용하세요.

**접근성** · 취소에 먼저 포커스를 두고 닫으면 원래 위치로 돌아옵니다.

**함께 쓰는 요소** · [ActionArea](https://wondesignstudio.github.io/roots/components/ActionArea.md)

## React

```tsx
import { useState } from "react"
import { Alert, Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [open,setOpen] = useState(false)
  return <>
    <Button onClick={()=>setOpen(true)}>확인 경고창 보기</Button>
    <Alert open={open} onClose={()=>setOpen(false)} onConfirm={()=>console.log("확인")} title={"수정을 그만둘까요?"} confirmLabel={"나가기"} cancelLabel={"계속 수정"}>{"저장하지 않은 내용은 사라집니다."}</Alert>
  </>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Alert) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
