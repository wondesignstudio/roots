# Pagination · 페이지 이동

Roots 0.11.1 · Molecules · Navigations

번호나 화살표로 결과 페이지를 이동합니다. 페이지 번호는 1부터 시작합니다.

처음과 마지막에서 범위를 넘기지 않습니다.

## 디자인

- 구성 · 이전 / 페이지 번호 / 다음
- 상태 · 첫 페이지 / 현재 / 마지막
- 동작과 표시 · 번호를 누르면 해당 페이지로, 화살표는 한 페이지씩 이동합니다.
- 위계 · 현재 번호를 강조하고 양 끝에서는 이동할 수 없는 방향을 잠급니다.
- 간격 · 좁은 폭에서는 현재 위치 주변 번호를 우선합니다.
- 적용 · 검색 조건을 바꾼 뒤에는 page를 새 total 범위 안에서 정합니다.

**접근성** · 현재 페이지와 비활성 이동 버튼을 구분합니다.

**함께 쓰는 요소** · [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md), [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { useState } from "react"
import { Pagination } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(2)
  return <Pagination onPageChange={setValue} total={7} page={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Pagination) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
