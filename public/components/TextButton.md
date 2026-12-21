# TextButton · 텍스트 버튼

Roots 0.9.0 · Atoms · Actions

글자로 보조 동작을 제시합니다. 제목 옆에 더 보기 같은 동작을 배치하세요.

페이지 이동에는 링크를 우선하세요.

**접근성** · 키보드 포커스를 확인하세요.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { TextButton } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TextButton onAction={()=>console.log("선택")} label={"전체 보기"} arrow disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TextButton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
