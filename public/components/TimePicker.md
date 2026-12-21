# TimePicker · 시간 선택

Roots 0.11.0 · Atoms · Selection And Input

기기의 시간 선택기로 시각을 입력합니다. 값은 HH:mm 형식입니다. 분 단위 제한에는 step을 사용하세요.

시간대는 별도 문구로 알려 주세요.

## 디자인

- 구성 · 시각 입력 / 시각 선택기
- 상태 · 비어 있음 / 시각 선택 / 잠금
- 동작과 표시 · 기기의 시각 입력 방식으로 시간과 분을 정합니다.
- 위계 · 날짜와 시간대를 별도 문구로 알려 오해를 줄입니다.
- 간격 · 오전·오후와 선택기 영역까지 들어갈 여유를 둡니다.
- 적용 · 기본값은 24시간제 HH:mm으로 정하고 서비스의 시간대를 함께 확인합니다.

**접근성** · 키보드와 기기의 기본 선택기를 지원합니다.

## React

```tsx
import { TimePicker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TimePicker label={"시작 시간"} defaultValue={"09:30"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TimePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
