# BottomSheet · 바텀 시트

Roots 0.11.0 · Organisms · Presentation

화면 아래에서 보조 작업을 엽니다. children에 관련 설정이나 선택지를 넣으세요.

긴 여러 단계 작업은 별도 화면으로 분리하세요.

## 디자인

- 구성 · 제목 / 본문 / 적용 / 닫기
- 형태 · 간단한 설명과 적용은 짧은 시트에 담고, 선택지가 많으면 본문만 스크롤할 수 있게 둡니다.
- 상태 · 열림 / 변경 / 적용 / 취소
- 동작과 표시 · 적용과 닫기를 별도로 제공하고 끌기 없이도 닫게 합니다.
- 위계 · 현재 화면과 관련된 선택만 담습니다. 긴 절차는 별도 화면으로 옮깁니다.
- 간격 · 본문이 길어져도 아래 적용 영역과 안전 여백을 확보합니다.
- 적용 · 닫을 때 임시 변경값을 유지할지 제품에서 결정해 안내합니다.

**접근성** · Esc와 닫기 버튼을 제공합니다.

**함께 쓰는 요소** · [ActionArea](https://wondesignstudio.github.io/roots/components/ActionArea.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { useState } from "react"
import { BottomSheet, Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [open,setOpen] = useState(false)
  return <>
    <Button onClick={()=>setOpen(true)}>바텀 시트 보기</Button>
    <BottomSheet open={open} onClose={()=>setOpen(false)} onConfirm={()=>console.log("확인")} title={"보기 설정"} confirmLabel={"적용하기"}>{"변경한 설정은 이 기기에 저장됩니다."}</BottomSheet>
  </>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/BottomSheet) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
