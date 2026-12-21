# DateRangePicker · 기간 입력

Roots 0.11.1 · Molecules · Roots

시작일과 종료일을 함께 입력해 조회할 기간을 정합니다. 같은 날을 허용합니다. 시작일이 종료일을 지나면 입력값을 보존하고 종료일에 오류를 표시합니다.

단일 날짜 선택에는 DatePicker를 사용하세요. 서버에서도 입력 순서와 허용 범위를 검증하세요.

## 디자인

- 구성 · 시작일 / 종료일 / 검증 문구
- 상태 · 미입력 / 부분 입력 / 정상 / 순서 오류
- 동작과 표시 · 시작일과 종료일은 따로 편집할 수 있어야 합니다.
- 위계 · 두 날짜의 선후 관계를 함께 검사하고 수정할 날짜를 알려줍니다.
- 간격 · 한 줄에 두 날짜가 안 들어가면 시작일 다음에 종료일을 쌓습니다.
- 적용 · 필수 여부를 지정하고 조회 시 마지막 날짜 포함 여부를 명시합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/DateRangePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/web.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
