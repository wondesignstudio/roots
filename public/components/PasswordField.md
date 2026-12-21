# PasswordField · 비밀번호 입력

Roots 0.9.0 · Molecules · Roots

입력을 가리고 필요할 때 내용을 확인합니다. 표시 버튼으로 확인합니다. 입력 영역을 떠나거나 Escape를 누르면 다시 가려집니다.

예제에는 실제 비밀번호를 입력하지 마세요.

**접근성** · 입력값을 코드 예제에 복사하지 않습니다. 표시와 숨기기 버튼에 이름을 제공합니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { PasswordField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PasswordField label={"비밀번호"} placeholder={"비밀번호를 입력하세요"} disabled={false} invalid={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PasswordField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
