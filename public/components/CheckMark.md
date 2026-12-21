# CheckMark · 체크 마크

Roots 0.11.0 · Atoms · Selection And Input

읽음이나 확인 여부를 간결하게 표시합니다. 하나의 확인 문장과 함께 사용하세요.

필수 동의를 미리 선택하지 마세요.

## 디자인

- 구성 · 체크 기호 / 확인 문구
- 상태 · 미확인 / 확인 / 잠금
- 동작과 표시 · 기호와 확인 문구를 함께 눌러 상태를 바꿉니다.
- 위계 · 한 가지 확인에 씁니다. 필수 동의와 선택 동의는 분리합니다.
- 간격 · 긴 문장은 기호 다음 글자의 시작선에서 줄을 바꿉니다.
- 적용 · 처음에는 확인하지 않은 상태로 두고 사용자가 직접 선택하게 합니다.

**접근성** · Space로 전환 가능한 체크박스를 사용합니다.

## React

```tsx
import { CheckMark } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <CheckMark label={"안내 사항을 확인했어요"} defaultChecked={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/CheckMark) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/inputs.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
