# PageCounter · 페이지 카운터

Roots 0.11.0 · Atoms · Navigations

전체 수와 현재 위치를 숫자로 표시합니다. 갤러리처럼 별도의 이동 수단이 있을 때 씁니다.

숫자 자체를 버튼처럼 보이게 하지 마세요.

## 디자인

- 구성 · 현재 순서 / 구분 기호 / 전체 수
- 상태 · 첫 항목 / 중간 / 끝
- 동작과 표시 · 위치만 보여줍니다. 이동 버튼은 따로 제공합니다.
- 위계 · 전체 수보다 현재 순서를 먼저 읽게 합니다.
- 간격 · 두 자리 이상에서도 앞뒤 숫자를 한 묶음으로 유지합니다.
- 적용 · 사용자에게 첫 항목을 1로 표시합니다. 전체가 비면 카운터를 숨깁니다.

**접근성** · 보이는 순서대로 현재 위치와 전체 수를 읽습니다.

## React

```tsx
import { PageCounter } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PageCounter page={2} total={8} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PageCounter) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
