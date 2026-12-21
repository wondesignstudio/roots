# Toast · 토스트

Roots 0.11.0 · Molecules · Feedback

짧은 결과를 잠시 표시합니다. 복사 완료처럼 추가 조작이 필요 없는 결과에 사용하세요.

중요한 오류나 확인 요청에는 쓰지 마세요.

## 디자인

- 구성 · 짧은 결과 / 표시 시간
- 상태 · 나타남 / 유지 / 사라짐
- 동작과 표시 · 버튼이 없는 일시 알림입니다. 현재 작업의 포커스를 유지합니다.
- 위계 · 복사 완료처럼 확인이 필요 없는 결과를 한 문장으로 전합니다.
- 간격 · 문구 길이에 맞추되 화면 가장자리와 하단 탐색을 피합니다.
- 적용 · 표시 시간은 읽을 분량에 맞춥니다. 동작이 필요하면 Snackbar로 전환합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/Toast) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
