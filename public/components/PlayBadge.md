# PlayBadge · 재생 배지

Roots 0.9.0 · Atoms · Contents

영상임을 표시하고 재생 시간을 보여줍니다. 썸네일 위에 짧은 시간 정보를 올리세요.

배지에 재생 동작을 직접 연결하지 마세요.

**접근성** · 재생 동작은 상위 버튼에서 설명하세요.

## React

```tsx
import { PlayBadge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PlayBadge duration={"03:24"} label={"재생"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PlayBadge) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
