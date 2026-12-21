# TopNavigation · 상단 내비게이션

Roots 0.9.0 · Organisms · Navigations

화면 제목과 상위 이동을 한 줄에 둡니다. 뒤로 가기와 현재 화면의 행동을 연결하세요.

전역 메뉴를 모두 담지 마세요.

**접근성** · 아이콘 버튼마다 행동 이름을 지정하세요.

**함께 쓰는 요소** · [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { TopNavigation } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TopNavigation onAction={()=>console.log("선택")} onBack={()=>history.back()} title={"알림 설정"} back actionLabel={"추가 메뉴"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TopNavigation) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
