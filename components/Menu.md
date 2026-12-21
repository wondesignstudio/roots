# Menu · 메뉴

Roots 0.9.0 · Molecules · Presentation

버튼에 연결된 명령 목록을 펼칩니다. 항목을 고르면 선택한 동작을 실행합니다.

긴 검색 목록은 Autocomplete를 쓰세요.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/Menu) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/overlays.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
