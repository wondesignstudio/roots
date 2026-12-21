# SettingsLayout · 설정 레이아웃

Roots 0.11.1 · Templates · Roots

제목과 내용, 하단 행동 영역을 배치합니다. 같은 구조에 제품별 설정과 행동을 넣으세요.

레이아웃에 데이터 요청을 넣지 마세요.

## 디자인

- 구성 · 영역 제목 / 설정 본문 / 하단 영역
- 형태 · 하단 영역에는 초기화나 저장처럼 이 설정 묶음에 적용할 행동을 넣습니다.
- 상태 · 짧은 내용 / 긴 내용
- 동작과 표시 · 레이아웃 자체에는 클릭을 붙이지 않습니다.
- 위계 · 페이지 제목 아래 한 설정 주제를 배치하고 제목 단계를 유지합니다.
- 간격 · 본문과 하단 행동의 좌우 기준선을 맞춥니다.
- 적용 · 제목은 설정 범위로 정하고 저장 동작은 사용하는 화면이 관리합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/SettingsLayout) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/screens.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
