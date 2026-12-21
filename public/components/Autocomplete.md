# Autocomplete · 자동완성

Roots 0.11.1 · Molecules · Presentation

입력한 값과 일치하는 선택지를 제안합니다. 후보가 없을 때 안내 문구를 제공합니다.

입력 중에 첫 항목을 자동 확정하지 마세요.

## 디자인

- 구성 · 입력창 / 추천 목록 / 활성 항목
- 상태 · 입력 / 탐색 / 확정 / 결과 없음
- 동작과 표시 · 입력 포커스를 유지한 채 후보를 탐색하고 선택합니다.
- 위계 · 입력한 문자열과 선택한 결과를 구분합니다.
- 간격 · 후보 목록 시작선을 입력창과 맞추고 긴 이름을 구분할 폭을 확보합니다.
- 적용 · 검색 응답 순서가 뒤바뀌어도 최신 검색어의 후보만 표시합니다.

**접근성** · 한글 조합을 보호하고 방향키로 선택해 Enter로 확정합니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md)

## React

```tsx
import { Autocomplete } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Autocomplete label={"도시"} placeholder={"도시 검색"} options={["서울","수원","인천","부산","대전","대구","광주"]} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Autocomplete) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
