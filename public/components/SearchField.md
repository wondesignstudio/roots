# SearchField · 검색 필드

Roots 0.9.0 · Molecules · Selection And Input

검색어를 입력하고 한 번에 지웁니다. onSearch로 목록을 걸러내고 결과 수를 함께 표시하세요.

원격 검색은 응답 순서와 빈 결과를 따로 처리하세요.

**접근성** · 지우기 후 포커스를 입력창으로 돌려줍니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md)

## React

```tsx
import { SearchField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <SearchField label={"팀원 검색"} placeholder={"팀원 검색"} defaultValue={"김지우"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SearchField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
