# SettingRow · 설정 행

Roots 0.9.0 · Molecules · Roots

한 설정의 의미와 스위치를 묶습니다. 한 줄에 하나의 설정만 배치하세요.

다른 동작을 하는 링크를 행 위에 덮지 마세요.

**접근성** · 설명이 스위치에 연결되며 이름을 바꾸지 않습니다.

**함께 쓰는 요소** · [Switch](https://wondesignstudio.github.io/roots/components/Switch.md)

## React

```tsx
import { SettingRow } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <SettingRow label={"댓글 알림"} description={"댓글이 달리면 알려드려요."} defaultChecked disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SettingRow) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
