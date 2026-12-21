# Checkbox · 체크박스

Roots 0.9.0 · Atoms · Selection And Input

한 개 이상의 항목을 선택합니다. 여러 선택이 가능하거나 제출 전에 동의받을 때 사용하세요.

필수 동의를 미리 선택하지 마세요.

**접근성** · 텍스트를 눌러도 선택됩니다. 그룹은 fieldset과 legend로 설명합니다.

## React

```tsx
import { Checkbox } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Checkbox label={"새 소식 받기"} defaultChecked disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Checkbox) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
