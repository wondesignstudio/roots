# IconButton · 아이콘 버튼

Roots 0.11.0 · Atoms · Actions

아이콘으로 짧은 동작을 실행합니다. 공간이 좁고 동작이 익숙할 때 씁니다.

아이콘이 생소하면 글자를 함께 쓰세요.

## 디자인

- 구성 · 아이콘 / 버튼 면 / 접근 가능한 이름
- 상태 · 기본 / 포커스 / 누름 / 비활성
- 동작과 표시 · 그림 바깥 버튼 면까지 누를 수 있습니다. 인접 버튼의 영역과 겹치지 않게 둡니다.
- 위계 · 도구 모음에서는 한 가지 강도를 유지하고 뜻이 낯선 행동에는 문구를 더합니다.
- 간격 · 아이콘을 키워 여백을 채우지 말고 버튼의 중심을 맞춥니다.
- 적용 · 검색은 ‘검색 열기’처럼 결과가 드러나는 이름을 지정합니다.

**접근성** · label에 실제 행동을 적으세요.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { IconButton } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <IconButton onAction={()=>console.log("선택")} label={"저장"} icon={"bookmark"} variant={"soft"} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/IconButton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
