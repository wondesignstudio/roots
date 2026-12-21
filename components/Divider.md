# Divider · 구분선

Roots 0.9.0 · Atoms · Roots

관련된 두 영역의 경계를 표시합니다. 문구를 비우면 실선만 표시됩니다. 순수 장식이면 장식용을 켜세요.

모든 행에 선을 넣기 전에 간격으로 묶을 수 있는지 살펴보세요.

**접근성** · 의미 있는 구분선은 separator 역할을 갖습니다.

## React

```tsx
import { Divider } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Divider decorative={false}>{"또는"}</Divider>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Divider) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
