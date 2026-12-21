# Radio · 라디오

Roots 0.9.0 · Atoms · Selection And Input

한 그룹에서 한 가지를 고릅니다. 보기끼리 같은 name을 부여하세요.

선택을 취소할 수 있어야 하면 선택 안 함을 추가하세요.

**접근성** · 하나의 fieldset 안에서 방향키로 선택합니다.

## React

```tsx
import { Radio } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Radio label={"매주"} name={"frequency"} value={"weekly"} defaultChecked disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Radio) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
