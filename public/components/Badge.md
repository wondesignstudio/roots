# Badge · 배지

Roots 0.11.0 · Atoms · Contents

짧은 문구로 항목의 상태를 표시합니다. 목록이나 제목 바로 옆에서 진행 단계를 알려 주세요.

클릭 동작을 붙이지 마세요.

## 디자인

- 구성 · 배경 / 상태 점 / 짧은 문구
- 상태 · 일반 / 정보 / 완료 / 주의 / 오류
- 동작과 표시 · 표시 전용입니다. 눌러서 필터를 바꾸려면 Chip을 씁니다.
- 위계 · 제목 옆에는 판단에 필요한 상태 하나만 남깁니다.
- 간격 · 상하 4px, 좌우 12px를 두고 점과 문구는 8px 띄웁니다.
- 적용 · 일반 분류는 neutral, 완료는 success입니다. 점을 숨겨도 의미가 남아야 합니다.

**접근성** · 색을 구분하지 않아도 이해할 수 있는 문구를 사용하세요.

## React

```tsx
import { Badge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Badge tone={"success"} dot>{"완료"}</Badge>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Badge) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
