# SegmentedControl · 세그먼트 컨트롤

Roots 0.11.0 · Molecules · Selection And Input

한 가지 표시 방식을 빠르게 고릅니다. 비슷한 길이의 선택지를 사용하세요.

복수 선택에는 Chip을 사용하세요.

## 디자인

- 구성 · 묶음 면 / 항목명 / 선택 면
- 상태 · 선택 / 미선택 / 잠금
- 동작과 표시 · 항목 한 칸 전체를 눌러 표시 방식을 바꿉니다.
- 위계 · 일간·주간·월간처럼 하나만 유효한 기준을 모읍니다.
- 간격 · 가장 긴 문구를 기준으로 각 칸의 폭을 맞춥니다.
- 적용 · 항목이 길거나 많아지면 Select로 바꿉니다.

**접근성** · 라디오 그룹의 방향키 동작을 지원합니다.

## React

```tsx
import { useState } from "react"
import { SegmentedControl } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(1)
  return <SegmentedControl onIndexChange={setValue} label={"기간"} items={["일간","주간","월간"]} index={value} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SegmentedControl) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
