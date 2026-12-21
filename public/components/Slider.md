# Slider · 슬라이더

Roots 0.9.0 · Atoms · Selection And Input

범위 안에서 값을 조정합니다. 드래그와 방향키를 지원합니다. 조정한 숫자를 함께 보여 주세요.

정확한 값을 직접 입력해야 한다면 입력창을 함께 제공하세요.

**접근성** · 입력 이름과 최솟값, 최댓값을 확인합니다.

## React

```tsx
import { Slider } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Slider label={"음량"} defaultValue={48} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Slider) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
