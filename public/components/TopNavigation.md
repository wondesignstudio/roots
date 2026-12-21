# TopNavigation · 상단 내비게이션

Roots 0.11.1 · Organisms · Navigations

화면 제목과 상위 이동을 한 줄에 둡니다. 뒤로 가기와 현재 화면의 행동을 연결하세요.

전역 메뉴를 모두 담지 마세요.

## 디자인

- 구성 · 뒤로 / 화면 제목 / 보조 메뉴
- 상태 · 첫 화면 / 하위 화면
- 동작과 표시 · 뒤로와 메뉴는 분리하고 제목을 눌러도 이동하지 않게 둡니다.
- 위계 · 가운데 제목으로 현재 위치를 알려주고 전역 탐색은 별도로 둡니다.
- 간격 · 양쪽 버튼 자리를 먼저 확보한 뒤 제목의 폭을 정합니다.
- 적용 · 이전 화면이 없는 경우 뒤로 버튼을 숨깁니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/TopNavigation) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
