# Divider · 구분선

Roots 0.11.0 · Atoms · Roots

관련된 두 영역의 경계를 표시합니다. 문구를 비우면 실선만 표시됩니다. 순수 장식이면 장식용을 켜세요.

모든 행에 선을 넣기 전에 간격으로 묶을 수 있는지 살펴보세요.

## 디자인

- 구성 · 구분선 / 선택 문구
- 상태 · 장식 / 의미 구분
- 동작과 표시 · 읽는 요소이며 조절 핸들로 사용하지 않습니다.
- 위계 · 공백만으로 구분하기 어려운 그룹 사이에 한 번 둡니다.
- 간격 · 선의 위아래에 같은 여백을 두고 카드 테두리와 겹치지 않게 합니다.
- 적용 · 장식용이면 decorative를 켜고 대안 관계에는 ‘또는’을 씁니다.

**접근성** · 의미 있는 구분선은 separator 역할을 갖습니다.

## React

```tsx
import { Divider } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Divider decorative={false}>{"또는"}</Divider>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Divider) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
