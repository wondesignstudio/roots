# SectionHeader · 섹션 제목

Roots 0.11.1 · Molecules · Contents

구역의 제목과 관련 행동을 묶습니다. 구역 안의 항목을 대표하는 제목을 사용하세요.

글자 크기로 제목 단계를 정하지 마세요.

## 디자인

- 구성 · 제목 / 설명 / 보조 행동
- 상태 · 제목만 / 설명 포함 / 행동 포함
- 동작과 표시 · 끝의 행동만 따로 실행하고 제목은 읽을 수 있게 둡니다.
- 위계 · 시각적인 크기와 별개로 문서에서 차지하는 제목 단계를 정합니다.
- 간격 · 좁은 폭에서는 설명을 제목 아래에 두어 행동과 겹치지 않게 합니다.
- 적용 · level은 상위 제목보다 한 단계 아래로 지정합니다.

**접근성** · 문서 구조에 맞춰 level을 정하세요.

**함께 쓰는 요소** · [TextButton](https://wondesignstudio.github.io/roots/components/TextButton.md)

## React

```tsx
import { SectionHeader } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <SectionHeader onAction={()=>console.log("선택")} title={"최근 본 글"} description={"지난 7일"} actionLabel={"전체 보기"} level={2} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SectionHeader) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
