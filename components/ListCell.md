# ListCell · 목록 셀

Roots 0.11.0 · Molecules · Contents

한 항목의 설명과 동작을 연결합니다. onAction을 넘기면 행 전체가 버튼이 됩니다.

클릭 동작이 없는 행에는 이동 아이콘을 넣지 마세요.

## 디자인

- 구성 · 선행 아이콘 / 제목 / 설명 / 후행 표시
- 상태 · 기본 / 포커스 / 비활성
- 동작과 표시 · 행 전체를 한 동작으로 사용하거나 내부 조작 영역을 분리합니다.
- 위계 · 제목만으로 결과를 예측하게 하고 설명은 개수나 시점으로 보완합니다.
- 간격 · 선행 아이콘 유무를 같은 목록 안에서 통일해 텍스트 시작선을 맞춥니다.
- 적용 · 이동과 값 변경을 같은 행에 중복 연결하지 않습니다.

**접근성** · 행 안에 버튼이 있다면 행 자체의 클릭은 비우세요.

## React

```tsx
import { ListCell } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <ListCell onAction={()=>console.log("선택")} title={"즐겨찾기"} description={"저장한 글 8개"} icon={"bookmark"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/ListCell) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
