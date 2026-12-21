# FormField · 입력 항목

Roots 0.11.0 · Molecules · Selection And Input

입력창에 제목과 도움말, 오류를 연결합니다. 문제의 원인과 바로 고칠 수 있는 방법을 함께 적어 주세요.

오류와 힌트를 동시에 읽게 하지 마세요.

## 디자인

- 구성 · 라벨 / 입력창 / 도움말 또는 오류
- 상태 · 안내 / 입력 / 검증 오류 / 비활성
- 동작과 표시 · 라벨과 입력창은 한 질문에 연결합니다. 오류 문구는 읽는 영역입니다.
- 위계 · 오류가 생기면 일반 도움말보다 수정 방법을 먼저 보여줍니다.
- 간격 · 라벨과 설명을 필드에 가깝게 묶고 다음 질문까지의 간격을 더 크게 둡니다.
- 적용 · 오류에 잘못된 부분과 고치는 법을 씁니다. 해결하면 error를 비웁니다.

**접근성** · 오류는 alert로 알리고 입력과 설명을 연결합니다.

**함께 쓰는 요소** · [TextField](https://wondesignstudio.github.io/roots/components/TextField.md)

## React

```tsx
import { FormField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <FormField label={"이메일"} placeholder={"name@example.com"} hint={"초대장을 받을 주소예요."} error={""} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FormField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
