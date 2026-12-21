# Button · 버튼

Roots 0.11.1 · Atoms · Actions

누르면 작업을 실행합니다. 가장 중요한 행동 하나에 채움 버튼을 쓰세요. 같은 영역의 다른 행동은 약하게 표시하세요.

페이지 이동은 링크를 쓰세요. 처리 중에는 재요청을 막으세요.

## 디자인

- 구성 · 선행 아이콘 / 행동 문구 / 버튼 면
- 상태 · 기본 / 누름 / 처리 중 / 비활성
- 동작과 표시 · 아이콘과 문구가 한 버튼입니다. 모바일 주요 동작은 large 이상을 권장합니다.
- 위계 · 한 영역에서 채움은 다음 행동 하나에 씁니다. 보조 행동은 soft, 덜 중요한 행동은 ghost로 낮춥니다.
- 간격 · 기본 large는 상하 12px, 좌우 20px입니다. 아이콘과 문구는 8px 띄웁니다.
- 적용 · 삭제처럼 되돌리기 어려운 행동에만 danger를 씁니다. 진행 중에도 동사를 유지하세요.

**접근성** · Enter와 Space로 실행합니다. 로딩 중에도 이름을 유지합니다.

## React

```tsx
import { Button } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Button icon={"plus"} size={"large"} variant={"fill"} tone={"primary"} loading={false} disabled={false} block={false}>{"추가하기"}</Button>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Button) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
