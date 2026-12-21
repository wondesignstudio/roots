# Menu · 메뉴

Roots 0.11.1 · Molecules · Presentation

버튼에 연결된 명령 목록을 펼칩니다. 항목을 고르면 선택한 동작을 실행합니다.

긴 검색 목록은 Autocomplete를 쓰세요.

## 디자인

- 구성 · 실행 버튼 / 목록 / 현재 초점
- 상태 · 닫힘 / 열림 / 항목 이동 / 선택
- 동작과 표시 · 버튼에서 열고 항목 한 행을 눌러 실행합니다.
- 위계 · 같은 대상에 할 수 있는 행동을 자주 쓰는 순서로 놓습니다.
- 간격 · 메뉴가 화면 가장자리에서 잘리지 않도록 주변 폭을 확인합니다.
- 적용 · 선택 결과를 실행 버튼이나 결과 목록에 반영합니다.

**접근성** · 방향키와 Home, End, Esc를 지원합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { Menu } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Menu onSelect={item=>console.log(item)} label={"정렬 기준"} items={["최신순","이름순","인기순"]} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Menu) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
