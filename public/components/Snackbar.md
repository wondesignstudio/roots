# Snackbar · 스낵바

Roots 0.11.0 · Molecules · Feedback

작업 결과와 되돌릴 행동을 함께 제공합니다. 최대 너비는 440px이고 작은 화면에서는 좌우로 16px씩 띄웁니다. 한 줄에 들어가지 않으면 실행 취소와 닫기를 함께 다음 줄 오른쪽에 배치합니다.

결정이 필요한 작업을 자동으로 닫지 마세요.

## 디자인

- 구성 · 결과 문구 / 후속 행동 / 닫기
- 형태 · 짧은 결과는 한 줄, 긴 결과는 두 단으로 배치합니다. 실행 취소가 필요 없으면 행동을 생략합니다.
- 상태 · 표시 / 실행 취소 / 직접 닫기
- 동작과 표시 · 실행 취소와 닫기를 분리합니다. 문구 영역을 누를 때는 변경하지 않습니다.
- 위계 · 가장 최근 결과 한 건과 되돌리기 한 가지를 제공합니다.
- 간격 · 기본 폭 440px, 모바일 좌우 16px입니다. 긴 문구 아래에 행동과 닫기를 함께 둡니다.
- 적용 · 사용자가 복구할 시간이 필요하면 수동 닫기를 유지합니다. 되돌린 뒤 원래 항목도 복원하세요.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/Snackbar) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
