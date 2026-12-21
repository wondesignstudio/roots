# Table · 데이터 표

Roots 0.11.1 · Organisms · Contents

여러 행의 값을 같은 기준으로 비교합니다. 열 이름을 눌러 정렬 순서를 바꿉니다.

서로 다른 단위를 한 열에 넣지 마세요.

## 디자인

- 구성 · 표 제목 / 열 머리글 / 데이터 행
- 상태 · 기본 / 오름차순 / 내림차순
- 동작과 표시 · 정렬할 수 있는 열 제목에서만 순서를 바꿉니다.
- 위계 · 비교 기준을 첫 열에 두고 수치는 단위가 같을 때만 비교합니다.
- 간격 · 각 행의 같은 열에 동일한 안쪽 여백을 적용합니다.
- 적용 · 머리글과 행의 셀 개수를 맞추고 편집이나 선택이 필요하면 DataGrid를 씁니다.

**접근성** · 표 제목과 열 제목, 현재 정렬 방향을 전달합니다.

## React

```tsx
import { Table } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Table caption={"팀별 작업 현황"} headers={["구분","완료","대기"]} rows={[["디자인","12","3"],["기획","8","4"],["개발","21","2"]]} sortable />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Table) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
