# Breadcrumb · 경로 탐색

Roots 0.9.0 · Molecules · Roots

상위 페이지와 현재 위치를 보여 줍니다. 마지막 항목은 현재 위치입니다. 앞선 항목에는 순서대로 실제 링크를 연결하세요.

단순한 단계 표시는 ProgressTracker를 사용하세요.

**접근성** · nav에 구별되는 이름을 주고 현재 항목에 aria-current를 표시합니다.

## React

```tsx
import { Breadcrumb } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Breadcrumb items={["시작하기","컴포넌트","버튼"]} hrefs={["#/start","#/components"]} label={"페이지 경로"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Breadcrumb) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
