# Thumbnail · 썸네일

Roots 0.10.2 · Atoms · Contents

정해진 비율로 미디어를 미리 보여줍니다. 16:9, 4:3, 1:1 가운데 한 비율을 고릅니다. src를 생략하거나 불러오지 못하면 쿨그레이 바탕에 이미지 아이콘을 표시합니다.

잘려도 안전한 이미지를 선택하세요.

**접근성** · 정보를 담은 이미지에는 내용에 맞는 alt를 제공합니다.

**함께 쓰는 요소** · [PlayBadge](https://wondesignstudio.github.io/roots/components/PlayBadge.md)

## React

```tsx
import { Thumbnail } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Thumbnail alt={"이미지 없음"} ratio={"landscape"} duration={""} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Thumbnail) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
