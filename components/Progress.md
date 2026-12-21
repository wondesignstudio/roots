# Progress · 진행률

Roots 0.9.0 · Atoms · Navigations

전체 작업 중 마친 비율을 표시합니다. 분모가 정해진 작업에만 사용하세요.

시간을 추정해 임의로 채우지 마세요.

**접근성** · 0 이상 100 이하의 숫자와 작업 이름을 전달합니다.

## React

```tsx
import { Progress } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Progress label={"파일 업로드"} value={64} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Progress) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
