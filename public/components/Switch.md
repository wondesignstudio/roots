# Switch · 스위치

Roots 0.11.1 · Atoms · Selection And Input

켜거나 끄는 두 상태를 전환합니다. 설정을 바꿨을 때 현재 값이 바로 보이도록 합니다.

동의 후 제출이 필요하면 Checkbox를 쓰세요.

## 디자인

- 구성 · 트랙 / 손잡이
- 상태 · 꺼짐 / 켜짐 / 잠금
- 동작과 표시 · 52 × 32px 트랙을 포함한 높이 44px 영역을 누릅니다. 옆 설명은 별도입니다.
- 위계 · 바로 적용되는 설정 하나에 씁니다. 묶어서 제출하는 선택에는 Checkbox를 검토하세요.
- 간격 · 트랙 크기를 유지하고 긴 설명이 줄을 바꾸게 둡니다.
- 적용 · 켜고 꺼도 이름은 ‘댓글 알림’으로 유지하고 결과만 바꿉니다.

**접근성** · 읽히는 이름을 제공하고 Space 키로 전환하세요.

## React

```tsx
import { Switch } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Switch label={"알림 받기"} defaultChecked disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Switch) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
