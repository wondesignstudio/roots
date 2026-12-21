# TextButton · 텍스트 버튼

Roots 0.11.1 · Atoms · Actions

글자로 보조 동작을 제시합니다. 제목 옆에 더 보기 같은 동작을 배치하세요.

페이지 이동에는 링크를 우선하세요.

## 디자인

- 구성 · 행동 문구 / 선택 화살표
- 상태 · 기본 / 포커스 / 비활성
- 동작과 표시 · 글자와 화살표가 한 번에 실행됩니다.
- 위계 · 제목 옆 전체 보기처럼 보조 행동에 씁니다. 실제 URL 이동에는 Link를 씁니다.
- 간격 · 화살표와 마지막 글자가 따로 줄을 바꾸지 않게 문구를 줄입니다.
- 적용 · 펼치기처럼 현재 위치에서 끝나는 행동은 화살표를 생략해도 됩니다.

**접근성** · 키보드 포커스를 확인하세요.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { TextButton } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <TextButton onAction={()=>console.log("선택")} label={"전체 보기"} arrow disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/TextButton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
