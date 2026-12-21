# TimePicker · 시간 선택

Roots 0.9.0 · Atoms · Selection And Input

기기의 시간 선택기로 시각을 입력합니다. 값은 HH:mm 형식입니다. 분 단위 제한에는 step을 사용하세요.

시간대는 별도 문구로 알려 주세요.

**접근성** · 키보드와 기기의 기본 선택기를 지원합니다.

## React

```tsx
import { TimePicker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TimePicker label={"시작 시간"} defaultValue={"09:30"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TimePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
