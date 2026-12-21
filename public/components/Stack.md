# Stack · 간격과 배치

Roots 0.9.0 · Atoms · Roots

여러 요소를 일정한 간격으로 배치합니다. 행은 공간이 부족하면 자동으로 줄을 바꿉니다. 열은 세로 순서를 유지합니다. gap과 padding은 0부터 32까지 등록된 여백만 사용하세요.

같은 방향에 자식의 바깥 여백을 중복하지 마세요.

**접근성** · 시각적 순서와 키보드 이동 순서를 일치시키세요.

**함께 쓰는 요소** · [Badge](https://wondesignstudio.github.io/roots/components/Badge.md)

## React

```tsx
import { Stack, Badge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Stack direction={"row"} gap={8} padding={12}>
    <Badge>기획</Badge>
    <Badge tone="success">디자인</Badge>
    <Badge tone="warning">개발</Badge>
  </Stack>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Stack) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
