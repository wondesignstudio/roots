# PlayBadge · 재생 배지

Roots 0.11.0 · Atoms · Contents

영상임을 표시하고 재생 시간을 보여줍니다. 썸네일 위에 짧은 시간 정보를 올리세요.

배지에 재생 동작을 직접 연결하지 마세요.

## 디자인

- 구성 · 재생 기호 / 재생 시간
- 형태 · 재생 시간은 짧은 영상은 분과 초로, 긴 영상은 시와 분과 초로 구분합니다.
- 상태 · 시간 표시 / 짧은 라벨
- 동작과 표시 · 재생 대상 위의 표시입니다. 별도 포커스는 상위 재생 버튼에 둡니다.
- 위계 · 영상 제목보다 작은 보조 정보로 둡니다.
- 간격 · 썸네일 모서리와 겹치지 않게 안쪽에 둡니다.
- 적용 · 긴 영상은 시간 단위를 포함하고 재생 행동 이름은 상위에서 제공합니다.

**접근성** · 재생 동작은 상위 버튼에서 설명하세요.

## React

```tsx
import { PlayBadge } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <PlayBadge duration={"03:24"} label={"재생"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/PlayBadge) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
