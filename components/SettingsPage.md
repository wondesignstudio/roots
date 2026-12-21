# SettingsPage · 알림 설정 화면

Roots 0.11.0 · Pages · Roots

설정 변경부터 저장과 재시도까지 연결합니다. 저장이 끝난 뒤에만 성공 메시지를 표시하세요.

저장 실패 시 입력을 초기화하지 마세요.

## 디자인

- 구성 · 제목 / 알림 설정 / 저장 / 결과 안내
- 형태 · 일반 저장과 실패 후 재시도 흐름을 제공합니다. 위에서 저장 실패 재현을 켜면 후자를 확인할 수 있습니다.
- 상태 · 초기 / 변경 / 저장 중 / 성공 / 재시도
- 동작과 표시 · 스위치에서 값을 바꾸고 저장 버튼으로 확정합니다.
- 위계 · 저장 실패 시 변경값을 유지하고 저장 영역 가까이 복구 방법을 둡니다.
- 간격 · 결과 메시지가 늘어나도 마지막 설정을 가리지 않게 배치합니다.
- 적용 · 예제 저장소를 제품의 조회·저장 함수로 바꾸고 실패 뒤 다시 저장할 수 있게 합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/SettingsPage) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/screens.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
