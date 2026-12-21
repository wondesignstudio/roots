# TextField · 텍스트 필드

Roots 0.9.0 · Atoms · Selection And Input

한 줄의 정보를 입력받습니다. 입력 전후에 이름이 남도록 FormField와 조합하세요.

자리표시자에만 필수 조건을 적지 마세요.

**접근성** · label은 입력의 접근 가능한 이름입니다. 오류 설명은 FormField로 연결합니다.

## React

```tsx
import { TextField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TextField label={"이름"} placeholder={"이름을 입력해 주세요"} type={"text"} invalid={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TextField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
