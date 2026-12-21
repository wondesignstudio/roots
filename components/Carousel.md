# Carousel · 캐러셀

Roots 0.11.1 · Organisms · Roots

카드나 이미지를 한 장씩 넘겨 봅니다. 좌우로 쓸거나 화살표를 누르세요. items에 이미지, 카드 또는 텍스트를 넣을 수 있습니다.

필수 안내를 뒤쪽 슬라이드에만 두지 마세요.

## 디자인

- 구성 · 현재 항목 / 이동 버튼 / 순서 표시
- 상태 · 처음 / 중간 / 마지막 / 순환
- 동작과 표시 · 이전과 다음 버튼을 항상 이용할 수 있게 둡니다.
- 위계 · 한 번에 한 항목에 집중하고 현재 순서를 표시합니다.
- 간격 · 항목이 바뀌어도 이동 버튼의 위치를 유지합니다.
- 적용 · 순환은 끝과 처음이 자연스럽게 연결되는 목록에서만 켭니다.

**접근성** · 자동 재생하지 않습니다. 방향키와 Home, End로 이동하며 현재 순서를 알립니다.

**함께 쓰는 요소** · [PageCounter](https://wondesignstudio.github.io/roots/components/PageCounter.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { useState } from "react"
import { Carousel } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(0)
  return <Carousel onIndexChange={setValue} label={"작업 단계"} items={["01  요구사항 정리","02  화면 설계","03  사용성 검증"]} index={value} loop />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Carousel) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
