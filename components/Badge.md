# Badge · 배지

Roots 0.9.0 · Atoms · Contents

짧은 문구로 항목의 상태를 표시합니다. 목록이나 제목 바로 옆에서 진행 단계를 알려 주세요.

클릭 동작을 붙이지 마세요.

**접근성** · 색을 구분하지 않아도 이해할 수 있는 문구를 사용하세요.

## React

```tsx
import { Badge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Badge tone={"success"} dot>{"진행 중"}</Badge>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Badge) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
