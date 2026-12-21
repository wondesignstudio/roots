# AvatarGroup · 아바타 그룹

Roots 0.9.0 · Molecules · Contents

여러 참여자와 남은 인원을 보여줍니다. 참여자 이름을 실제 표시 순서로 보내세요.

남은 인원을 전체 인원과 혼동하지 않게 하세요.

**접근성** · 그룹 이름에 전체 명단이 포함됩니다.

**함께 쓰는 요소** · [Avatar](https://wondesignstudio.github.io/roots/components/Avatar.md)

## React

```tsx
import { AvatarGroup } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <AvatarGroup names={["김지우","이주원","박현","정민서","최유진"]} limit={3} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/AvatarGroup) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
