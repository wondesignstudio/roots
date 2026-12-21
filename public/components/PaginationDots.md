# PaginationDots · 페이지 표시 점

Roots 0.11.1 · Molecules · Navigations

점으로 슬라이드 위치를 확인하고 이동합니다. 짧은 갤러리에 사용하세요.

많은 페이지를 한 번에 나열하지 마세요.

## 디자인

- 구성 · 위치 점 / 현재 표시
- 상태 · 대기 / 현재
- 동작과 표시 · 각 점의 버튼을 눌러 원하는 순서로 이동합니다.
- 위계 · 위치가 몇 개뿐인 콘텐츠에 씁니다. 많으면 번호로 바꿉니다.
- 간격 · 보이는 점보다 넓은 버튼 면을 확보하고 서로 겹치지 않게 둡니다.
- 적용 · 표시 개수와 선택 위치를 실제 슬라이드에 연결합니다.

**접근성** · 위치마다 순서를 나타내는 버튼 이름을 제공합니다.

## React

```tsx
import { useState } from "react"
import { PaginationDots } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(1)
  return <PaginationDots onPageChange={setValue} total={5} page={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PaginationDots) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
