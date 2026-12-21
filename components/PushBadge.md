# PushBadge · 알림 배지

Roots 0.9.0 · Atoms · Feedback

새 알림 수 또는 유무를 표시합니다. 읽음 처리에 맞춰 개수를 갱신하세요.

0일 때는 배지를 노출하지 않습니다.

**접근성** · 점으로 표시할 때도 개수를 전달합니다.

## React

```tsx
import { PushBadge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PushBadge count={3} dot={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PushBadge) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
