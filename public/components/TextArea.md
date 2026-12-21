# TextArea · 여러 줄 입력

Roots 0.9.0 · Atoms · Selection And Input

여러 줄의 글을 작성하고 남은 길이를 확인합니다. 긴 답변과 설명에 적절한 줄 수를 지정하세요.

한 줄 입력은 TextField를 사용하세요.

**접근성** · 글자 수를 표시하고 오류 시 aria-invalid를 전달합니다.

## React

```tsx
import { TextArea } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TextArea label={"소개"} placeholder={"소개를 적어 주세요"} rows={3} maxLength={200} disabled={false} invalid={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TextArea) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
