# RadioGroup · 라디오 그룹

Roots 0.9.0 · Molecules · Roots

여러 선택지 중 한 가지를 선택합니다. 한 그룹에 같은 입력 이름을 사용하고 별도 그룹은 구분하세요.

여러 항목을 동시에 고를 때는 Checkbox를 사용하세요.

**접근성** · Tab으로 진입하고 방향키로 선택합니다. 그룹 레이블이 선택 기준을 설명합니다.

**함께 쓰는 요소** · [Radio](https://wondesignstudio.github.io/roots/components/Radio.md)

## React

```tsx
import { useState } from "react"
import { RadioGroup } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(1)
  return <RadioGroup onIndexChange={setValue} label={"알림 주기"} items={["매일","매주","매월"]} index={value} vertical={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/RadioGroup) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
