# Select · 셀렉트

Roots 0.11.0 · Atoms · Selection And Input

정해진 목록에서 값을 고릅니다. 선택지가 많고 기본 공간이 작을 때 유용합니다.

항목이 두세 개라면 Radio도 검토하세요.

## 디자인

- 구성 · 선택값 / 펼침 아이콘 / 옵션 목록
- 상태 · 닫힘 / 선택 중 / 선택 완료 / 비활성
- 동작과 표시 · 화살표를 포함한 입력 면에서 기기의 선택기를 엽니다.
- 위계 · 선택지가 짧고 적으면 RadioGroup으로 한눈에 비교하게 합니다.
- 간격 · 가장 긴 값과 화살표가 겹치지 않는 너비를 확보합니다.
- 적용 · 화면에 보이는 이름과 저장할 식별자가 다르면 label과 value를 구분합니다.

**접근성** · 브라우저의 기본 목록과 키보드 조작을 따릅니다.

## React

```tsx
import { Select } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Select label={"공개 범위"} options={["전체 공개","팀만 공개","비공개"]} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Select) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
