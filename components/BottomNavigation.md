# BottomNavigation · 하단 내비게이션

Roots 0.11.0 · Organisms · Navigations

모바일의 주요 목적지를 전환합니다. 자주 찾는 세 가지에서 다섯 가지 화면에 연결하세요.

동작 실행용 버튼을 메뉴에 섞지 마세요.

## 디자인

- 구성 · 목적지 아이콘 / 이름 / 현재 위치
- 상태 · 기본 / 현재 / 이동
- 동작과 표시 · 각 항목의 아이콘과 글자를 한 영역으로 묶습니다.
- 위계 · 전역 목적지만 배치하고 화면 내부의 분류는 Tabs로 옮깁니다.
- 간격 · 항목마다 같은 폭을 주고 기기의 하단 안전 영역을 확보합니다.
- 적용 · 항목과 아이콘 배열의 순서를 맞추고 경로가 바뀔 때 선택도 갱신합니다.

**접근성** · 현재 위치를 aria-current로 전달합니다.

## React

```tsx
import { useState } from "react"
import { BottomNavigation } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(0)
  return <BottomNavigation onIndexChange={setValue} label={"주 메뉴"} items={["홈","검색","내 정보"]} icons={["home","search","profile"]} index={value} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/BottomNavigation) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
