# Popover · 팝오버

Roots 0.11.0 · Molecules · Presentation

기준 버튼 가까이에 보충 설명을 펼칩니다. 본문의 흐름을 유지하면서 설명이 필요할 때 씁니다.

반드시 확인할 내용은 Alert를 사용하세요.

## 디자인

- 구성 · 기준 버튼 / 제목 / 설명
- 형태 · 제목은 대상을, 본문은 현재 조건에 따라 달라지는 결과를 설명합니다.
- 상태 · 닫힘 / 열림 / 복귀
- 동작과 표시 · 버튼으로 설명을 열고 닫은 뒤 같은 위치로 돌아옵니다.
- 위계 · 지금 보고 있는 항목에 관한 보충 정보만 넣습니다.
- 간격 · 기준점 가까이 두되 질문과 답변이 동시에 보이게 합니다.
- 적용 · 제목은 짧게, 설명은 현재 설정이 미치는 범위로 제한합니다.

**접근성** · 포커스를 안내 영역으로 옮기고 Esc로 복귀합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { Popover } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Popover label={"공유 범위"} title={"팀에 공개"}>{"같은 팀의 구성원만 열람할 수 있어요."}</Popover>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Popover) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
