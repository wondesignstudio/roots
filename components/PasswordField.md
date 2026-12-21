# PasswordField · 비밀번호 입력

Roots 0.11.1 · Molecules · Roots

입력을 가리고 필요할 때 내용을 확인합니다. 표시 버튼으로 확인합니다. 입력 영역을 떠나거나 Escape를 누르면 다시 가려집니다.

예제에는 실제 비밀번호를 입력하지 마세요.

## 디자인

- 구성 · 가려진 값 / 표시 전환 / 라벨
- 상태 · 가림 / 표시 / 오류 / 비활성
- 동작과 표시 · 끝 버튼은 표시 여부만 바꾸며 제출하지 않습니다.
- 위계 · 입력 조건과 실패 이유는 필드 가까이 둡니다.
- 간격 · 표시 전환 자리를 유지하고 긴 입력값과 겹치지 않게 둡니다.
- 적용 · 기본은 가림으로 두고 실제 입력값을 예제나 분석 로그에 남기지 않습니다.

**접근성** · 입력값을 코드 예제에 복사하지 않습니다. 표시와 숨기기 버튼에 이름을 제공합니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { PasswordField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PasswordField label={"비밀번호"} placeholder={"비밀번호를 입력하세요"} disabled={false} invalid={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PasswordField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
