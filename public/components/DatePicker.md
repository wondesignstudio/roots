# DatePicker · 날짜 선택

Roots 0.11.1 · Atoms · Selection And Input

기기의 날짜 선택기로 날짜를 입력합니다. 값은 YYYY-MM-DD 형식입니다. min과 max로 기간을 제한하세요.

기기마다 표시 순서가 다를 수 있습니다.

## 디자인

- 구성 · 날짜 입력 / 선택기
- 상태 · 비어 있음 / 날짜 선택 / 비활성
- 동작과 표시 · 입력창에서 기기 날짜 선택기를 사용합니다.
- 위계 · 시작일과 종료일이 함께 필요하면 DateRangePicker를 씁니다.
- 간격 · 지역별 날짜 형식과 선택기 아이콘이 들어갈 폭을 확보합니다.
- 적용 · 값은 YYYY-MM-DD로 전달하고 화면 형식은 기기 설정을 따릅니다.

**접근성** · 입력 이름을 유지하고 실제 기기에서 조작을 확인하세요.

## React

```tsx
import { DatePicker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <DatePicker label={"시작일"} defaultValue={"2026-12-21"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/DatePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
