# TagInput · 태그 입력

Roots 0.9.0 · Molecules · Roots

여러 검색어나 분류를 입력하고 하나씩 지웁니다. Enter 또는 쉼표로 추가합니다. 같은 문구는 중복되지 않으며 limit으로 최대 개수를 정합니다.

고정된 선택지만 허용한다면 CheckboxGroup을 사용하세요.

**접근성** · 한글 조합을 마친 뒤 입력합니다. 빈 칸에서 Backspace로 마지막 태그를 지울 수 있습니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { useState } from "react"
import { TagInput } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(["기획","디자인"])
  return <TagInput onTagsChange={setValue} label={"업무 태그"} tags={value} limit={5} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TagInput) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/fields.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
