# PushBadge · 알림 배지

Roots 0.11.0 · Atoms · Feedback

새 알림 수 또는 유무를 표시합니다. 읽음 처리에 맞춰 개수를 갱신하세요.

0일 때는 배지를 노출하지 않습니다.

## 디자인

- 구성 · 알림 점 / 개수 / 보조 설명
- 상태 · 없음 / 점 / 숫자 / 상한 초과
- 동작과 표시 · 상위 알림 버튼이 동작을 담당합니다.
- 위계 · 정확한 개수가 판단에 필요할 때만 숫자를 보입니다.
- 간격 · 개수가 늘어도 아이콘과 주변 버튼을 가리지 않게 모서리에 둡니다.
- 적용 · 읽음 처리 후 실제 개수를 갱신하고 0일 때 빈 알림을 강조하지 않습니다.

**접근성** · 점으로 표시할 때도 개수를 전달합니다.

## React

```tsx
import { PushBadge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PushBadge count={3} dot={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PushBadge) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
