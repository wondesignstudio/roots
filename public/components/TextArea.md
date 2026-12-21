# TextArea · 여러 줄 입력

Roots 0.11.1 · Atoms · Selection And Input

여러 줄의 글을 작성하고 남은 길이를 확인합니다. 긴 답변과 설명에 적절한 줄 수를 지정하세요.

한 줄 입력은 TextField를 사용하세요.

## 디자인

- 구성 · 여러 줄 입력창 / 글자 수 / 제한
- 상태 · 비어 있음 / 작성 중 / 제한 도달 / 오류
- 동작과 표시 · 본문 전체에서 입력합니다. 글자 수는 읽는 정보입니다.
- 위계 · 긴 답변을 위한 설명은 입력 전에, 제한은 입력 가까이에 둡니다.
- 간격 · rows로 예상 분량을 확보하고 글자 수가 마지막 줄을 가리지 않게 합니다.
- 적용 · 최대 길이를 실제 저장 규칙과 맞추고 초과 시 줄일 분량을 알려줍니다.

**접근성** · 글자 수를 표시하고 오류 시 aria-invalid를 전달합니다.

## React

```tsx
import { TextArea } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TextArea label={"소개"} placeholder={"소개를 적어 주세요"} rows={3} maxLength={200} disabled={false} invalid={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TextArea) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
