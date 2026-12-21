# NotificationSettings · 알림 그룹

Roots 0.11.0 · Organisms · Roots

관련된 알림 설정을 한 그룹에서 다룹니다. 부모가 두 설정 값을 관리하고 저장 시점을 결정합니다.

사용자가 바꾼 다른 옵션을 덮어쓰지 마세요.

## 디자인

- 구성 · 설정 묶음 / 알림별 행 / 개별 스위치
- 상태 · 일부 켜짐 / 모두 꺼짐 / 처리 중
- 동작과 표시 · 각 스위치가 해당 알림만 바꿉니다.
- 위계 · 같은 설정 그룹에 속하는 알림만 묶어 한 번에 검토할 수 있게 합니다.
- 간격 · 행의 스위치 열과 시작선을 맞추고 그룹 간 여백을 더 넓힙니다.
- 적용 · 값을 상위에서 관리해 일괄 저장 중 모든 행에 같은 잠금 상태를 전달합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/NotificationSettings) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/screens.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
