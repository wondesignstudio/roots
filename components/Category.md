# Category · 카테고리

Roots 0.11.0 · Molecules · Navigations

같은 영역의 세부 분류를 고릅니다. 하위 분류별로 같은 종류의 콘텐츠를 표시하세요.

서로 다른 페이지를 여는 메뉴로 쓰지 마세요.

## 디자인

- 구성 · 분류 묶음 / 선택 항목
- 상태 · 전체 / 특정 분류
- 동작과 표시 · 각 이름을 눌러 현재 목록의 범위를 바꿉니다.
- 위계 · 전체 항목을 먼저 두고 같은 기준의 분류만 나열합니다.
- 간격 · 두 줄로 내려가도 항목 간격을 유지합니다.
- 적용 · 분류가 바뀌면 첫 페이지로 돌리고 현재 선택값을 목록과 맞춥니다.

**접근성** · 선택 여부와 항목 이름을 전달합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { useState } from "react"
import { Category } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(1)
  return <Category onIndexChange={setValue} label={"관심 분야"} items={["전체","디자인","개발"]} index={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Category) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
