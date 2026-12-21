# Switch · 스위치

Roots 0.9.0 · Atoms · Selection And Input

켜거나 끄는 두 상태를 전환합니다. 설정을 바꿨을 때 현재 값이 바로 보이도록 합니다.

동의 후 제출이 필요하면 Checkbox를 쓰세요.

**접근성** · 읽히는 이름을 제공하고 Space 키로 전환하세요.

## React

```tsx
import { Switch } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Switch label={"알림 받기"} defaultChecked disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Switch) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
