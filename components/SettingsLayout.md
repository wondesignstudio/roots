# SettingsLayout · 설정 레이아웃

Roots 0.9.0 · Templates · Roots

제목과 내용, 하단 행동 영역을 배치합니다. 같은 구조에 제품별 설정과 행동을 넣으세요.

레이아웃에 데이터 요청을 넣지 마세요.

**접근성** · 페이지 제목 아래의 h2 영역으로 사용합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md), [SettingRow](https://wondesignstudio.github.io/roots/components/SettingRow.md)

## React

```tsx
import { useState } from "react"
import { SettingsLayout, Button, SettingRow } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [checked, setChecked] = useState(true)
  return <SettingsLayout title={"알림 설정"} actions={<Button block onClick={() => setChecked(true)}>초기화</Button>}>
    <SettingRow label="댓글 알림" checked={checked} onChange={e => setChecked(e.target.checked)} />
  </SettingsLayout>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SettingsLayout) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/screens.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
