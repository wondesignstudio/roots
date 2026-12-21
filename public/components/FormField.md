# FormField · 입력 항목

Roots 0.9.0 · Molecules · Selection And Input

입력창에 제목과 도움말, 오류를 연결합니다. 문제의 원인과 바로 고칠 수 있는 방법을 함께 적어 주세요.

오류와 힌트를 동시에 읽게 하지 마세요.

**접근성** · 오류는 alert로 알리고 입력과 설명을 연결합니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md)

## React

```tsx
import { FormField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <FormField label={"이메일"} placeholder={"name@example.com"} hint={"초대장을 받을 주소예요."} error={""} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FormField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
