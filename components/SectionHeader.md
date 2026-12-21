# SectionHeader · 섹션 제목

Roots 0.9.0 · Molecules · Contents

구역의 제목과 관련 행동을 묶습니다. 구역 안의 항목을 대표하는 제목을 사용하세요.

글자 크기로 제목 단계를 정하지 마세요.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/SectionHeader) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
