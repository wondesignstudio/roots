# FallbackView · 빈 화면

Roots 0.9.0 · Molecules · Feedback

비어 있는 이유와 다음 행동을 안내합니다. 검색 결과가 없거나 처음 방문했을 때 씁니다.

오류를 빈 목록으로 숨기지 마세요.

**접근성** · 다음 행동을 구체적으로 표현하세요.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { FallbackView } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <FallbackView onAction={()=>console.log("선택")} title={"저장한 글이 없어요"} description={"관심 있는 글을 저장하면 여기에 모입니다."} actionLabel={"글 찾아보기"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FallbackView) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
