# FallbackView · 빈 화면

Roots 0.11.1 · Molecules · Feedback

비어 있는 이유와 다음 행동을 안내합니다. 검색 결과가 없거나 처음 방문했을 때 씁니다.

오류를 빈 목록으로 숨기지 마세요.

## 디자인

- 구성 · 상황 제목 / 이유 / 다음 행동
- 형태 · 첫 이용에는 시작 행동을, 빈 검색 결과에는 조건 변경을, 오류에는 다시 시도를 연결합니다.
- 상태 · 첫 이용 / 결과 없음 / 오류
- 동작과 표시 · 해결할 수 있는 행동 하나만 버튼으로 둡니다.
- 위계 · 검색 결과가 없으면 조건 변경, 불러오지 못했으면 재시도를 먼저 제공합니다.
- 간격 · 비어 있는 영역 안에서 제목과 설명을 행동보다 가깝게 묶습니다.
- 적용 · 빈 화면의 원인마다 제목과 버튼을 함께 바꿉니다.

**접근성** · 다음 행동을 구체적으로 표현하세요.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { FallbackView } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <FallbackView onAction={()=>console.log("선택")} title={"저장한 글이 없어요"} description={"관심 있는 글을 저장하면 여기에 모입니다."} actionLabel={"글 찾아보기"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FallbackView) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
