# PageCounter · 페이지 카운터

Roots 0.9.0 · Atoms · Navigations

전체 수와 현재 위치를 숫자로 표시합니다. 갤러리처럼 별도의 이동 수단이 있을 때 씁니다.

숫자 자체를 버튼처럼 보이게 하지 마세요.

**접근성** · 보이는 순서대로 현재 위치와 전체 수를 읽습니다.

## React

```tsx
import { PageCounter } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PageCounter page={2} total={8} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PageCounter) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
