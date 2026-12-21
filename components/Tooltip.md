# Tooltip · 툴팁

Roots 0.11.1 · Molecules · Presentation

마우스나 키보드로 접근할 때 짧은 설명을 제공합니다. 버튼의 이름을 보충하는 문장을 넣으세요.

필수 지시를 툴팁에만 두지 마세요.

## 디자인

- 구성 · 대상 / 보조 문구
- 상태 · 대기 / 포커스 / 표시 / 닫힘
- 동작과 표시 · 마우스와 키보드, 터치에서 같은 설명에 접근하게 합니다.
- 위계 · 아이콘 이름과 단축키를 보충합니다. 중요한 조건은 본문에 남깁니다.
- 간격 · 대상을 가리지 않도록 위나 아래의 여유 공간을 확인합니다.
- 적용 · 짧은 문구만 넣고 설명 안에 링크가 필요하면 별도 영역으로 옮깁니다.

**접근성** · 포커스와 터치로 열고 Esc로 닫습니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { Tooltip } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Tooltip label={"단축키"} placement={"top"}>{"검색 열기 · ⌘ K"}</Tooltip>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Tooltip) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
