# Notice · 안내

Roots 0.9.0 · Molecules · Feedback

화면 안에서 상태 변화와 후속 행동을 설명합니다. 사용자가 보고 있는 항목 가까이에 두세요.

사용자 확인이 필요한 결정을 자동으로 닫지 마세요.

**접근성** · 오류는 alert, 일반 안내는 status로 전달됩니다.

## React

```tsx
import { Notice } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Notice tone={"info"}>{"변경 사항을 저장했어요."}</Notice>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Notice) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
