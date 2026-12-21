# Loading · 로딩

Roots 0.9.0 · Atoms · Loading

완료 시점을 모르는 작업의 대기를 알립니다. 실제 작업 중에만 노출하세요.

완료 비율을 알면 Progress를 사용하세요.

**접근성** · 동작 줄이기 환경에서도 이름은 유지합니다.

## React

```tsx
import { Loading } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Loading label={"불러오는 중"} showLabel size={24} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Loading) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
