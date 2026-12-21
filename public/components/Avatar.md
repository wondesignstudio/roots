# Avatar · 아바타

Roots 0.11.1 · Atoms · Contents

이름의 첫 글자로 사용자를 식별합니다. 명단에서 이름과 함께 사용하세요.

색상만으로 사용자를 식별하지 마세요.

## 디자인

- 구성 · 원형 배경 / 이니셜 / 전체 이름
- 상태 · 이름 있음 / 이름 없음
- 동작과 표시 · 이미지 역할입니다. 프로필로 이동하려면 바깥에 링크를 둡니다.
- 위계 · 동명이인은 소속이나 이메일을 곁들여 구분합니다.
- 간격 · 44px 원형을 유지하고 이름이 길면 텍스트 영역을 줄바꿈합니다.
- 적용 · 공백을 제거한 첫 글자를 보여줍니다. 색으로 역할이나 권한을 암시하지 않습니다.

**접근성** · 전체 이름이 보조 기술에 전달됩니다.

## React

```tsx
import { Avatar } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Avatar name={"김지우"} tone={"info"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Avatar) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
