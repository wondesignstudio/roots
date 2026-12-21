# Chip · 칩

Roots 0.11.0 · Atoms · Actions

키워드 하나를 선택하거나 해제합니다. 여러 관심사를 독립적으로 고를 때 사용하세요.

읽기 전용 상태는 Badge를 쓰세요.

## 디자인

- 구성 · 라벨 / 선택 표시 / 배경
- 상태 · 기본 / 선택 / 비활성
- 동작과 표시 · 칩 전체를 눌러 선택하고 한 번 더 눌러 해제합니다.
- 위계 · 동시에 적용할 수 있는 짧은 조건을 나란히 둡니다.
- 간격 · 여러 줄에서도 가로와 세로 사이 간격을 일정하게 유지합니다.
- 적용 · 선택되어도 같은 문구를 유지하고 조건의 적용 여부만 바꿉니다.

**접근성** · 선택 여부를 aria-pressed로 전달합니다.

## React

```tsx
import { useState } from "react"
import { Chip } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(false)
  return <Chip onSelectedChange={setValue} label={"관심 주제"} selected={value} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Chip) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
