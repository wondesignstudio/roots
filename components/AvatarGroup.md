# AvatarGroup · 아바타 그룹

Roots 0.11.1 · Molecules · Contents

여러 참여자와 남은 인원을 보여줍니다. 참여자 이름을 실제 표시 순서로 보내세요.

남은 인원을 전체 인원과 혼동하지 않게 하세요.

## 디자인

- 구성 · 겹친 아바타 / 초과 인원 / 전체 이름
- 상태 · 전체 노출 / 일부 생략
- 동작과 표시 · 명단 요약입니다. 전체 인원 보기는 별도 행동으로 둡니다.
- 위계 · 현재 담당자를 먼저 배치하고 나머지는 합계로 줄입니다.
- 간격 · 원 사이 경계가 배경에서도 남도록 겹침을 유지합니다.
- 적용 · limit을 바꿔도 보조 기술이 전체 명단을 읽을 수 있게 names를 유지합니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/AvatarGroup) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
