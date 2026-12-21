# Stack · 간격과 배치

Roots 0.11.1 · Atoms · Roots

여러 요소를 일정한 간격으로 배치합니다. 행은 공간이 부족하면 자동으로 줄을 바꿉니다. 열은 세로 순서를 유지합니다. gap과 padding은 0부터 32까지 등록된 여백만 사용하세요.

같은 방향에 자식의 바깥 여백을 중복하지 마세요.

## 디자인

- 구성 · 부모 영역 / 자식 요소 / 간격
- 상태 · 가로 배열 / 줄바꿈 / 세로 배열
- 동작과 표시 · 배치 전용입니다. 내부의 각 조작 요소에 포커스가 갑니다.
- 위계 · 읽는 순서대로 자식을 넣고 한 묶음에 한 방향을 적용합니다.
- 간격 · gap은 자식 사이, padding은 바깥 경계 안에만 들어갑니다.
- 적용 · 폭이 줄면 가로 묶음의 줄바꿈을 확인하고 긴 항목은 column으로 정렬합니다.

**접근성** · 시각적 순서와 키보드 이동 순서를 일치시키세요.

**함께 쓰는 요소** · [Badge](https://wondesignstudio.github.io/roots/components/Badge.md)

## React

```tsx
import { Stack, Badge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Stack direction={"row"} gap={8} padding={12}>
    <Badge tone="neutral">기획</Badge>
    <Badge tone="neutral">디자인</Badge>
    <Badge tone="neutral">개발</Badge>
  </Stack>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Stack) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
