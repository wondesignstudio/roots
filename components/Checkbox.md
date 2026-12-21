# Checkbox · 체크박스

Roots 0.11.1 · Atoms · Selection And Input

한 개 이상의 항목을 선택합니다. 여러 선택이 가능하거나 제출 전에 동의받을 때 사용하세요.

필수 동의를 미리 선택하지 마세요.

## 디자인

- 구성 · 선택 상자 / 항목명
- 상태 · 해제 / 선택 / 일부 선택 / 비활성
- 동작과 표시 · 상자와 문구 전체가 최소 높이 44px인 하나의 선택 영역입니다.
- 위계 · 여러 개를 고를 수 있는 동급 항목을 묶습니다. 전체 선택은 개별 항목 위에 분리합니다.
- 간격 · 체크 상자와 문구는 8px 띄우고 두 번째 줄도 문구 시작에 맞춥니다.
- 적용 · 약관 보기 링크는 선택 라벨 밖에 두어 동작이 겹치지 않게 합니다.

**접근성** · 텍스트를 눌러도 선택됩니다. 그룹은 fieldset과 legend로 설명합니다.

## React

```tsx
import { Checkbox } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Checkbox label={"새 소식 받기"} defaultChecked scale={"medium"} bold={false} stretch={false} indeterminate={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Checkbox) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
