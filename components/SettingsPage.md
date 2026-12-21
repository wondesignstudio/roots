# SettingsPage · 알림 설정 화면

Roots 0.9.0 · Pages · Roots

설정 변경부터 저장과 재시도까지 연결합니다. 저장이 끝난 뒤에만 성공 메시지를 표시하세요.

저장 실패 시 입력을 초기화하지 마세요.

**접근성** · 처리 중에는 중복 저장을 막고 결과를 상태 메시지로 전달합니다.

**함께 쓰는 요소** · [SettingsLayout](https://wondesignstudio.github.io/roots/components/SettingsLayout.md), [NotificationSettings](https://wondesignstudio.github.io/roots/components/NotificationSettings.md), [Button](https://wondesignstudio.github.io/roots/components/Button.md), [Notice](https://wondesignstudio.github.io/roots/components/Notice.md)

## React

```tsx
import { SettingsPage } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <SettingsPage onSave={async value => {
    localStorage.setItem("preferences", JSON.stringify(value))
  }} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SettingsPage) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/screens.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
