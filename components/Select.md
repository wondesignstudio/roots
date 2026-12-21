# Select · 셀렉트

Roots 0.9.0 · Atoms · Selection And Input

정해진 목록에서 값을 고릅니다. 선택지가 많고 기본 공간이 작을 때 유용합니다.

항목이 두세 개라면 Radio도 검토하세요.

**접근성** · 브라우저의 기본 목록과 키보드 조작을 따릅니다.

## React

```tsx
import { Select } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Select label={"공개 범위"} options={["전체 공개","팀만 공개","비공개"]} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Select) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
