# BottomNavigation · 하단 내비게이션

Roots 0.9.0 · Organisms · Navigations

모바일의 주요 목적지를 전환합니다. 자주 찾는 세 가지에서 다섯 가지 화면에 연결하세요.

동작 실행용 버튼을 메뉴에 섞지 마세요.

**접근성** · 현재 위치를 aria-current로 전달합니다.

## React

```tsx
import { useState } from "react"
import { BottomNavigation } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(0)
  return <BottomNavigation onIndexChange={setValue} label={"주 메뉴"} items={["홈","검색","내 정보"]} icons={["home","search","profile"]} index={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/BottomNavigation) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
