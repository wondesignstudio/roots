# Button · 버튼

Roots 0.9.0 · Atoms · Actions

누르면 작업을 실행합니다. 가장 중요한 행동 하나에 채움 버튼을 쓰세요. 같은 영역의 다른 행동은 약하게 표시하세요.

페이지 이동은 링크를 쓰세요. 처리 중에는 재요청을 막으세요.

**접근성** · Enter와 Space로 실행합니다. 로딩 중에도 이름을 유지합니다.

## React

```tsx
import { Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Button icon={"plus"} size={"large"} variant={"fill"} tone={"primary"} loading={false} disabled={false} block={false}>{"추가하기"}</Button>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Button) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
