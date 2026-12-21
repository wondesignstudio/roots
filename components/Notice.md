# Notice · 안내

Roots 0.11.0 · Molecules · Feedback

화면 안에서 상태 변화와 후속 행동을 설명합니다. 사용자가 보고 있는 항목 가까이에 두세요.

사용자 확인이 필요한 결정을 자동으로 닫지 마세요.

## 디자인

- 구성 · 상태 아이콘 / 제목과 메시지 / 후속 행동 / 닫기
- 상태 · 정보 / 완료 / 주의 / 오류 / 일반
- 동작과 표시 · 후속 행동은 메시지 아래에 둡니다. 사용자가 반드시 확인해야 하는 내용에는 닫기 버튼을 생략합니다.
- 위계 · 계속 보여야 할 상태는 영향받는 대상 곁에 둡니다. 화면 전체에 같은 문구를 반복하지 않습니다.
- 간격 · 안쪽은 16px, 아이콘과 글은 8px 띄웁니다. 긴 글은 아이콘 아래로 흘리지 않습니다.
- 적용 · title로 요점을 전합니다. actionLabel과 onAction을 함께 지정하고 닫을 수 있으면 onClose에서 표시 상태를 갱신합니다.

**접근성** · 오류는 alert, 일반 안내는 status로 전달됩니다.

## React

```tsx
import { useState } from "react"
import { Notice } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [closed,setClosed]=useState(false)
  if(closed)return null
  return <Notice onClose={()=>setClosed(true)} onAction={()=>console.log("안내 행동 선택")} tone={"info"} title={"공유 범위 변경"} actionLabel={"변경 내용 보기"}>{"변경 사항은 다음 로그인부터 적용돼요."}</Notice>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Notice) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
