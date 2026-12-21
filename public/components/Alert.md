# Alert · 확인 경고창

Roots 0.11.0 · Organisms · Feedback

중요한 결정을 진행 전에 확인합니다. 행동의 결과를 구체적으로 설명하세요.

단순 안내에는 Notice를 사용하세요.

## 디자인

- 구성 · 질문 / 결과 설명 / 취소 / 확정
- 형태 · 위험한 변경은 취소와 확정을 함께 제공하고 단순 결과는 Notice로 전달합니다.
- 상태 · 열림 / 취소 / 확정 / 복귀
- 동작과 표시 · 취소와 확정을 분리하고 바깥 클릭으로 위험한 동작을 실행하지 않습니다.
- 위계 · 제목으로 의사를 묻고 본문에는 잃게 될 내용을 적습니다.
- 간격 · 좁은 화면 좌우 16px, 기본 24px로 두고 두 행동의 영역을 분리합니다.
- 적용 · 확정은 ‘삭제하기’처럼 결과가 분명한 동사를 사용합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/Alert) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
