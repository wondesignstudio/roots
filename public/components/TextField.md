# TextField · 텍스트 필드

Roots 0.11.1 · Atoms · Selection And Input

한 줄의 정보를 입력받습니다. 입력 전후에 이름이 남도록 FormField와 조합하세요.

자리표시자에만 필수 조건을 적지 마세요.

## 디자인

- 구성 · 입력 면 / 안내 문구 / 입력값
- 상태 · 비어 있음 / 입력 중 / 오류 / 비활성
- 동작과 표시 · 입력 면 어디서나 커서를 놓을 수 있게 둡니다.
- 위계 · 값이 입력되어도 질문을 알 수 있게 외부 라벨을 유지합니다.
- 간격 · 기본 선은 1px, 포커스와 오류 선은 2px입니다. 선이 바뀌어도 높이를 유지합니다.
- 적용 · 이메일과 전화번호에는 각각 email, tel을 지정해 키보드를 맞춥니다.

**접근성** · label은 입력의 접근 가능한 이름입니다. 오류 설명은 FormField로 연결합니다.

## React

```tsx
import { TextField } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TextField label={"이름"} placeholder={"이름을 입력해 주세요"} type={"text"} invalid={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TextField) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
