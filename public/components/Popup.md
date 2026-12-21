# Popup · 팝업

Roots 0.9.0 · Organisms · Presentation

현재 화면 안에서 짧은 작업에 집중합니다. 제목과 본문, 행동을 한데 배치하세요.

팝업 안에 또 다른 팝업을 열지 마세요.

**접근성** · 대화상자 안에서 키보드 포커스를 유지합니다.

**함께 쓰는 요소** · [ActionArea](https://wondesignstudio.github.io/roots/components/ActionArea.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { useState } from "react"
import { Popup, Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [open,setOpen] = useState(false)
  return <>
    <Button onClick={()=>setOpen(true)}>팝업 보기</Button>
    <Popup open={open} onClose={()=>setOpen(false)} onConfirm={()=>console.log("확인")} title={"공유 링크 만들기"} confirmLabel={"링크 만들기"} cancelLabel={"취소"}>{"링크를 가진 사람이 문서를 볼 수 있어요."}</Popup>
  </>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Popup) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
