# DateRangePicker · 기간 입력

Roots 0.9.0 · Molecules · Roots

시작일과 종료일을 함께 입력해 조회할 기간을 정합니다. 같은 날을 허용합니다. 시작일이 종료일을 지나면 입력값을 보존하고 종료일에 오류를 표시합니다.

단일 날짜 선택에는 DatePicker를 사용하세요. 서버에서도 입력 순서와 허용 범위를 검증하세요.

**접근성** · 각 날짜의 이름과 오류를 연결합니다. 기기 기본 날짜 선택기를 사용합니다.

**함께 쓰는 요소** · [DatePicker](https://wondesignstudio.github.io/roots/components/DatePicker.md)

## React

```tsx
import { useState } from "react"
import { DateRangePicker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(["2026-12-01","2026-12-21"])
  return <DateRangePicker onDatesChange={setValue} label={"조회 기간"} dates={value} startName={"start"} endName={"end"} required={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/DateRangePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/web.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
