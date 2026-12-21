# Skeleton · 스켈레톤

Roots 0.11.1 · Atoms · Loading

불러올 항목의 자리를 미리 확보합니다. 본문의 실제 줄 수와 구조에 맞추세요.

오류가 났다면 로딩을 종료하세요.

## 디자인

- 구성 · 자리 표시선 / 아바타 자리
- 상태 · 준비 / 데이터 도착
- 동작과 표시 · 자리 표시에는 포커스와 실행 동작을 주지 않습니다.
- 위계 · 실제로 표시될 제목과 본문의 위계를 따라갑니다.
- 간격 · 예정된 본문 줄 수와 사진 위치를 맞춰 교체 시 이동을 줄입니다.
- 적용 · 행 수와 아바타 유무를 맞추고 실패 시에는 복구 가능한 안내로 바꿉니다.

**접근성** · 장식 막대 대신 하나의 대기 상태를 전달합니다.

## React

```tsx
import { Skeleton } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Skeleton lines={3} avatar />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Skeleton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
