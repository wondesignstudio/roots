# DatePicker · 날짜 선택

Roots 0.9.0 · Atoms · Selection And Input

기기의 날짜 선택기로 날짜를 입력합니다. 값은 YYYY-MM-DD 형식입니다. min과 max로 기간을 제한하세요.

기기마다 표시 순서가 다를 수 있습니다.

**접근성** · 입력 이름을 유지하고 실제 기기에서 조작을 확인하세요.

## React

```tsx
import { DatePicker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <DatePicker label={"시작일"} defaultValue={"2026-12-21"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/DatePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
