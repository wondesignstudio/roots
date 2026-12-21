# Skeleton · 스켈레톤

Roots 0.9.0 · Atoms · Loading

불러올 항목의 자리를 미리 확보합니다. 본문의 실제 줄 수와 구조에 맞추세요.

오류가 났다면 로딩을 종료하세요.

**접근성** · 장식 막대 대신 하나의 대기 상태를 전달합니다.

## React

```tsx
import { Skeleton } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Skeleton lines={3} avatar />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Skeleton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
