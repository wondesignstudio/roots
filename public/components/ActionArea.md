# ActionArea · 행동 영역

Roots 0.11.0 · Molecules · Actions

서로 관련된 행동을 한 영역에 모읍니다. 짧은 동작은 나란히 배치하고 문구가 길면 세로로 쌓으세요.

같은 영역에서 여러 행동을 강조하지 마세요.

## 디자인

- 구성 · 주요 행동 / 보조 행동 / 버튼 묶음
- 상태 · 가로 / 세로 / 처리 중 / 비활성
- 동작과 표시 · 각 버튼만 독립적으로 실행됩니다. 버튼 사이 빈 공간은 누르지 않아도 됩니다.
- 위계 · 확정 행동 하나를 가장 강하게 표시하고 취소는 낮은 강도로 둡니다.
- 간격 · 문구가 겹치기 전에 세로로 쌓고 두 버튼의 폭을 맞춥니다.
- 적용 · 주요 동작을 저장·적용처럼 구체적인 동사로 바꾸고 중복 실행을 차단합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/ActionArea) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
