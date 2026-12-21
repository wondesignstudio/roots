# CoachMark · 단계별 안내

Roots 0.11.0 · Organisms · Roots

안내할 대상을 순서대로 강조하고 사용 방법을 설명합니다. targets에 실제 요소를 같은 순서로 전달하세요. onFinish에서 완료 여부를 저장하면 다시 표시할지 정할 수 있습니다.

안내를 끝내야만 서비스를 쓸 수 있도록 만들지 마세요.

## 디자인

- 구성 · 단계명 / 설명 / 이동과 종료
- 형태 · 처음부터 노출할지 사용자가 다시 안내를 요청할 때 열지 정합니다.
- 상태 · 시작 / 안내 중 / 건너뛰기 / 종료
- 동작과 표시 · 다음으로 진행하거나 언제든 건너뛰기로 나갑니다.
- 위계 · 한 단계에는 행동 하나만 설명하고 실제 화면 순서를 따릅니다.
- 간격 · 안내가 가리키는 조작 대상을 덮지 않게 둡니다.
- 적용 · 항목과 설명을 같은 순서로 전달하고 완료 여부는 제품이 저장합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/CoachMark) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
