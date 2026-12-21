# DataGrid · 데이터 그리드

Roots 0.11.0 · Organisms · Roots

열을 정렬하고 행을 선택하거나 수정합니다. 좁은 화면에서는 항목별로 열 이름을 표시합니다. 수정은 onRowsChange로, 선택은 onSelectionChange로 받습니다. 선택 키는 정렬 전 행 번호이므로 원본 순서가 바뀌면 key를 갱신하세요.

읽기만 필요한 경우 Table을 사용하세요. 대규모 서버 조회와 저장은 제품에 연결합니다.

## 디자인

- 구성 · 열 제목 / 선택 행 / 편집 셀 / 페이지 이동
- 상태 · 조회 / 정렬 / 선택 / 수정 / 취소
- 동작과 표시 · 정렬은 열 제목, 선택은 체크박스, 편집은 해당 셀에서 시작합니다.
- 위계 · 행을 식별할 정보를 먼저 두고 편집 가능한 값을 구분합니다.
- 간격 · 좁은 화면에서 행을 쌓을 때는 각 값에 열 이름을 붙입니다.
- 적용 · 선택과 편집 권한을 따로 설정하고 페이지 크기를 작업량에 맞춥니다.

**접근성** · 표 머리글에 정렬 방향을 표시합니다. Esc로 편집을 취소하고 기존 행으로 돌아갑니다.

**함께 쓰는 요소** · [Pagination](https://wondesignstudio.github.io/roots/components/Pagination.md), [Button](https://wondesignstudio.github.io/roots/components/Button.md), [Checkbox](https://wondesignstudio.github.io/roots/components/Checkbox.md), [TextField](https://wondesignstudio.github.io/roots/components/TextField.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { useState } from "react"
import { DataGrid } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [value,setValue] = useState([["화면 설계","이서윤","80%"],["사용성 조사","김도현","100%"],["문구 검토","최지우","60%"],["접근성 검사","김도현","40%"],["배포 준비","이서윤","20%"]])
  return <DataGrid onRowsChange={setValue} caption={"업무 현황"} headers={["작업","담당자","진행률"]} rows={value} pageSize={3} selectable editable />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/DataGrid) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/grid.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
