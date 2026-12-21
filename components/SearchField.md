# SearchField · 검색 필드

Roots 0.11.1 · Molecules · Selection And Input

검색어를 입력하고 한 번에 지웁니다. onSearch로 목록을 걸러내고 결과 수를 함께 표시하세요.

원격 검색은 응답 순서와 빈 결과를 따로 처리하세요.

## 디자인

- 구성 · 검색 아이콘 / 검색어 / 지우기
- 형태 · 빈 입력창에는 검색 범위를, 검색어가 있을 때는 지우기 버튼을 표시합니다.
- 상태 · 빈 검색어 / 입력 중 / 지운 뒤
- 동작과 표시 · 지우기는 입력창과 구분된 동작입니다. 누른 뒤 바로 다시 입력할 수 있어야 합니다.
- 위계 · 현재 검색 범위를 라벨에 명시합니다. 검색 결과보다 검색어가 먼저 보이게 둡니다.
- 간격 · 양쪽 아이콘 자리를 확보하고 긴 검색어만 안에서 이동하게 합니다.
- 적용 · 한글 입력을 마친 뒤 검색하고 빈 검색어에서는 초기 목록을 복원합니다.

**접근성** · 지우기 후 포커스를 입력창으로 돌려줍니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md)

## React

```tsx
import { SearchField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <SearchField label={"팀원 검색"} placeholder={"팀원 검색"} defaultValue={"김지우"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SearchField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
