# Radio · 라디오

Roots 0.11.1 · Atoms · Selection And Input

한 그룹에서 한 가지를 고릅니다. 보기끼리 같은 name을 부여하세요.

선택을 취소할 수 있어야 하면 선택 안 함을 추가하세요.

## 디자인

- 구성 · 원형 표시 / 선택 점 / 항목명
- 상태 · 미선택 / 선택 / 비활성
- 동작과 표시 · 원과 문구를 포함한 최소 44px 높이의 영역을 누릅니다.
- 위계 · 하나의 질문에 하나의 답만 남깁니다. 선택 해제가 필요하면 ‘없음’을 추가합니다.
- 간격 · 원과 문구는 8px 띄웁니다. 긴 선택지는 세로로 배치합니다.
- 적용 · 한 질문은 같은 name을 공유하고 항목별 value는 다르게 지정합니다.

**접근성** · 하나의 fieldset 안에서 방향키로 선택합니다.

## React

```tsx
import { Radio } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Radio label={"매주"} name={"frequency"} value={"weekly"} defaultChecked disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Radio) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
