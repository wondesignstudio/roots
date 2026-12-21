# Accordion · 아코디언

Roots 0.11.0 · Molecules · Contents

제목을 눌러 관련 내용을 펼치거나 접습니다. 자주 묻는 질문처럼 독립적인 설명을 묶으세요.

확인해야 할 핵심 조건을 숨기지 마세요.

## 디자인

- 구성 · 제목 버튼 / 상태 아이콘 / 내용 패널
- 상태 · 접힘 / 펼침 / 비활성
- 동작과 표시 · 제목 행을 눌러 엽니다. 본문 링크와 토글 영역을 분리합니다.
- 위계 · 질문을 제목에 쓰고 답변은 패널에 둡니다. 필수 경고는 처음부터 보이게 둡니다.
- 간격 · 긴 제목은 아이콘 앞에서 줄바꿈하고 내용의 시작선을 제목에 맞춥니다.
- 적용 · 사용자가 가장 먼저 확인할 내용만 처음부터 펼칩니다.

**접근성** · 제목 버튼이 펼침 여부와 연결된 영역을 알려줍니다.

## React

```tsx
import { useState } from "react"
import { Accordion } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState(false)
  return <Accordion onOpenChange={setValue} title={"결제 영수증은 어디서 받나요?"} open={value} disabled={false}>{"내 정보에서 결제 내역을 열고 영수증을 선택하세요."}</Accordion>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Accordion) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
