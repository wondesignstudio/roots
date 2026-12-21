# CoachMark · 단계별 안내

Roots 0.9.0 · Organisms · Roots

안내할 대상을 순서대로 강조하고 사용 방법을 설명합니다. targets에 실제 요소를 같은 순서로 전달하세요. onFinish에서 완료 여부를 저장하면 다시 표시할지 정할 수 있습니다.

안내를 끝내야만 서비스를 쓸 수 있도록 만들지 마세요.

**접근성** · Esc나 건너뛰기로 끝낼 수 있습니다. 종료하면 시작 버튼에 초점이 돌아갑니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { CoachMark } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <CoachMark onFinish={done=>console.log("완료 여부",done)} items={["검색","필터","저장"]} descriptions={["이름이나 키워드로 문서를 찾으세요.","필요한 문서 유형만 선택하세요.","다시 볼 문서를 저장하세요."]} defaultOpen />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/CoachMark) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
