# ListCell · 목록 셀

Roots 0.9.0 · Molecules · Contents

한 항목의 설명과 동작을 연결합니다. onAction을 넘기면 행 전체가 버튼이 됩니다.

클릭 동작이 없는 행에는 이동 아이콘을 넣지 마세요.

**접근성** · 행 안에 버튼이 있다면 행 자체의 클릭은 비우세요.

## React

```tsx
import { ListCell } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <ListCell onAction={()=>console.log("선택")} title={"즐겨찾기"} description={"저장한 글 8개"} icon={"bookmark"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/ListCell) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
