# Calendar · 월간 달력

Roots 0.9.0 · Organisms · Roots

한 달의 일정과 선택할 수 없는 날짜를 함께 보여 줍니다. 날짜는 현지 기준 YYYY-MM-DD로 입력하세요. min과 max로 범위를, blocked로 제외일을 정합니다.

기간을 입력할 때는 DateRangePicker를 사용하세요.

**접근성** · 방향키로 날짜를 탐색하고 Enter로 선택합니다. Page Up과 Page Down으로 월을 이동합니다.

**함께 쓰는 요소** · [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { useState } from "react"
import { Calendar } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState("2026-12-21")
  return <Calendar onValueChange={setValue} label={"예약 날짜"} value={value} blocked={["2026-12-25","2026-12-31"]} events={["2026-12-09","2026-12-16","2026-12-23"]} mondayFirst={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Calendar) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/fields.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
