# ListCard · 목록 카드

Roots 0.9.0 · Molecules · Contents

이미지 옆에 제목과 메타 정보를 배치합니다. 세로 목록에서 같은 종류의 항목을 비교할 때 씁니다.

한 줄에 너무 많은 정보를 넣지 마세요.

**접근성** · 실제 이동 목적지를 href로 전달하세요.

**함께 쓰는 요소** · [Thumbnail](https://wondesignstudio.github.io/roots/components/Thumbnail.md), [Badge](https://wondesignstudio.github.io/roots/components/Badge.md)

## React

```tsx
import { ListCard } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <ListCard onAction={()=>console.log("선택")} title={"숲길에서 보낸 하루"} description={"기록 12개"} badge={"추천"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/ListCard) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
