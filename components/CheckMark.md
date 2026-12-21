# CheckMark · 체크 마크

Roots 0.9.0 · Atoms · Selection And Input

읽음이나 확인 여부를 간결하게 표시합니다. 하나의 확인 문장과 함께 사용하세요.

필수 동의를 미리 선택하지 마세요.

**접근성** · Space로 전환 가능한 체크박스를 사용합니다.

## React

```tsx
import { CheckMark } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <CheckMark label={"안내 사항을 확인했어요"} defaultChecked={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/CheckMark) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
