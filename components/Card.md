# Card · 카드

Roots 0.9.0 · Molecules · Contents

하나의 콘텐츠를 이미지와 설명으로 소개합니다. src와 alt를 지정하고 상세 이동은 href로 연결하세요.

카드 링크 안에 별도 버튼을 중첩하지 마세요.

**접근성** · 제목과 중복되는 장식 이미지는 alt를 비웁니다.

**함께 쓰는 요소** · [Thumbnail](https://wondesignstudio.github.io/roots/components/Thumbnail.md), [Badge](https://wondesignstudio.github.io/roots/components/Badge.md)

## React

```tsx
import { Card } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Card onAction={()=>console.log("선택")} title={"여름 산책"} description={"바다와 산이 만나는 길"} badge={"여행"} ratio={"wide"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Card) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
