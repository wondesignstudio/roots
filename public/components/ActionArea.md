# ActionArea · 행동 영역

Roots 0.9.0 · Molecules · Actions

서로 관련된 행동을 한 영역에 모읍니다. 짧은 동작은 나란히 배치하고 문구가 길면 세로로 쌓으세요.

같은 영역에서 여러 행동을 강조하지 마세요.

**접근성** · 저장 중 중복 실행을 차단합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { ActionArea } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <ActionArea onAction={()=>console.log("선택")} onCancel={()=>console.log("취소")} primary={"저장하기"} secondary={"취소"} vertical={false} loading={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/ActionArea) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
