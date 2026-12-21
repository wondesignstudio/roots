# CheckboxGroup · 체크박스 그룹

Roots 0.9.0 · Molecules · Roots

서로 독립된 항목을 여러 개 선택합니다. 각 항목에 고유한 이름을 붙입니다. 체크한 값은 화면의 항목 순서로 전달합니다.

한 개만 고를 때는 RadioGroup을 사용하세요.

**접근성** · 그룹에 이름을 제공하고 각 항목을 Space로 선택하거나 해제합니다.

**함께 쓰는 요소** · [Checkbox](https://wondesignstudio.github.io/roots/components/Checkbox.md)

## React

```tsx
import { useState } from "react"
import { CheckboxGroup } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(["이메일"])
  return <CheckboxGroup onCheckedChange={setValue} label={"알림 채널"} name={"channels"} items={["이메일","문자","앱 푸시"]} checkedValues={value} vertical={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/CheckboxGroup) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/web.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
