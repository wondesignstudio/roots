# NotificationSettings · 알림 그룹

Roots 0.9.0 · Organisms · Roots

관련된 알림 설정을 한 그룹에서 다룹니다. 부모가 두 설정 값을 관리하고 저장 시점을 결정합니다.

사용자가 바꾼 다른 옵션을 덮어쓰지 마세요.

**접근성** · 처리 중에는 모든 스위치를 함께 잠급니다.

**함께 쓰는 요소** · [Stack](https://wondesignstudio.github.io/roots/components/Stack.md), [SettingRow](https://wondesignstudio.github.io/roots/components/SettingRow.md)

## React

```tsx
import { useState } from "react"
import { NotificationSettings } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value, setValue] = useState({replies:true, news:false})
  return <NotificationSettings value={value} onChange={setValue} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/NotificationSettings) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/screens.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
