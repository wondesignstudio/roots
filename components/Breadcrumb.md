# Breadcrumb · 경로 탐색

Roots 0.11.0 · Molecules · Roots

상위 페이지와 현재 위치를 보여 줍니다. 마지막 항목은 현재 위치입니다. 앞선 항목에는 순서대로 실제 링크를 연결하세요.

단순한 단계 표시는 ProgressTracker를 사용하세요.

## 디자인

- 구성 · 상위 경로 / 구분 기호 / 현재 위치
- 형태 · 상위 경로는 링크, 현재 위치는 텍스트로 표시합니다.
- 상태 · 이동 가능 / 현재
- 동작과 표시 · 상위 경로만 링크로 제공하고 구분 기호에는 동작을 주지 않습니다.
- 위계 · 큰 범위부터 현재 화면까지 차례로 보여줍니다.
- 간격 · 긴 경로는 구분 기호가 제목과 떨어지지 않게 묶습니다.
- 적용 · 현재 항목을 제외한 경로 순서대로 hrefs를 연결합니다.

**접근성** · nav에 구별되는 이름을 주고 현재 항목에 aria-current를 표시합니다.

## React

```tsx
import { Breadcrumb } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Breadcrumb items={["시작하기","컴포넌트","버튼"]} hrefs={["#/start","#/components"]} label={"페이지 경로"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Breadcrumb) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
