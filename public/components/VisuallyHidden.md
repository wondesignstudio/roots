# VisuallyHidden · 화면 읽기용 문구

Roots 0.11.1 · Atoms · Roots

화면에 보이지 않는 설명을 보조 기술에 전달합니다. 아이콘만 있는 버튼에 동작을 설명하는 문구를 넣습니다. 오른쪽 문구는 확인용입니다.

클릭 대상이나 포커스를 받는 요소를 숨기지 마세요.

## 디자인

- 구성 · 보조 문구 / 연결 대상
- 형태 · 예제는 그림 버튼에 숨은 문구를 넣고 옆에 실제로 읽히는 이름을 표시합니다.
- 상태 · 화면에서 숨김 / 보조 기술에서 읽기
- 동작과 표시 · 문구 자체에 클릭을 넣지 않고 이름이 필요한 버튼 안에 둡니다.
- 위계 · 그림만으로 알기 어려운 행동을 짧게 설명합니다.
- 간격 · 보이는 영역에 별도 여백을 만들지 않습니다.
- 적용 · 화면에 같은 문구가 있으면 중복으로 읽히지 않도록 한 번만 제공합니다.

**접근성** · 같은 이름을 aria-label로 중복 지정하지 않습니다.

## React

```tsx
import { VisuallyHidden, Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Button iconOnly onClick={()=>console.log("검색")}><span aria-hidden>⌕</span><VisuallyHidden>{"검색 열기"}</VisuallyHidden></Button>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/VisuallyHidden) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
