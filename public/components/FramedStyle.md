# FramedStyle · 선택 프레임

Roots 0.11.0 · Molecules · Selection And Input

관련 정보를 묶고 전체 영역을 선택합니다. 선택 단위마다 제목과 요약을 제공합니다.

내부에 다른 버튼을 중첩하지 마세요.

## 디자인

- 구성 · 외곽선 / 제목 / 세부 설명 / 선택 표시
- 상태 · 미선택 / 선택 / 비활성
- 동작과 표시 · 프레임 전체를 눌러 바꿉니다. 내부에 다른 버튼을 넣지 않습니다.
- 위계 · 선택지 간 차이는 제목과 설명에 같은 순서로 배치합니다.
- 간격 · 선택선을 강조해도 프레임 크기와 텍스트 위치는 유지합니다.
- 적용 · 여러 항목 중 하나만 고를 때는 상위에서 선택 상태를 함께 관리합니다.

**접근성** · 프레임 전체가 하나의 토글 버튼입니다.

## React

```tsx
import { useState } from "react"
import { FramedStyle } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(true)
  return <FramedStyle onSelectedChange={setValue} title={"주간 요약"} description={"매주 월요일에 보내 드려요."} selected={value} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FramedStyle) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
