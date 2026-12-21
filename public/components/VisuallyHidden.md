# VisuallyHidden · 화면 읽기용 문구

Roots 0.9.0 · Atoms · Roots

화면에 보이지 않는 설명을 보조 기술에 전달합니다. 아이콘만 있는 버튼에 동작을 설명하는 문구를 넣습니다. 오른쪽 문구는 확인용입니다.

클릭 대상이나 포커스를 받는 요소를 숨기지 마세요.

**접근성** · 같은 이름을 aria-label로 중복 지정하지 않습니다.

## React

```tsx
import { VisuallyHidden, Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Button iconOnly onClick={()=>console.log("검색")}><span aria-hidden>⌕</span><VisuallyHidden>{"검색 열기"}</VisuallyHidden></Button>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/VisuallyHidden) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
