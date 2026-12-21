# SettingRow · 설정 행

Roots 0.11.1 · Molecules · Roots

한 설정의 의미와 스위치를 묶습니다. 한 줄에 하나의 설정만 배치하세요.

다른 동작을 하는 링크를 행 위에 덮지 마세요.

## 디자인

- 구성 · 설정 이름 / 보조 설명 / 스위치
- 상태 · 켜짐 / 꺼짐 / 권한 제한
- 동작과 표시 · 끝의 스위치로 바꿉니다. 행에 중복 전환 이벤트를 붙이지 않습니다.
- 위계 · 이름에는 설정 대상, 설명에는 켰을 때 생기는 결과를 씁니다.
- 간격 · 설명이 길어져도 스위치는 같은 열을 유지합니다.
- 적용 · 잠긴 이유를 설명에 명시하고 label을 상태에 따라 바꾸지 않습니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/SettingRow) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
