# IconButton · 아이콘 버튼

Roots 0.9.0 · Atoms · Actions

아이콘으로 짧은 동작을 실행합니다. 공간이 좁고 동작이 익숙할 때 씁니다.

아이콘이 생소하면 글자를 함께 쓰세요.

**접근성** · label에 실제 행동을 적으세요.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { IconButton } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <IconButton onAction={()=>console.log("선택")} label={"저장"} icon={"bookmark"} variant={"soft"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/IconButton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
