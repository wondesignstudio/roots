# ListCard · 목록 카드

Roots 0.11.1 · Molecules · Contents

이미지 옆에 제목과 메타 정보를 배치합니다. 세로 목록에서 같은 종류의 항목을 비교할 때 씁니다.

한 줄에 너무 많은 정보를 넣지 마세요.

## 디자인

- 구성 · 왼쪽 이미지 / 제목 / 부가 정보
- 형태 · 사진이 있으면 왼쪽에 표시하고 없으면 대체 그림으로 같은 폭을 유지합니다.
- 상태 · 기본 / 이미지 누락
- 동작과 표시 · 이미지와 제목이 같은 곳으로 가면 하나의 링크로 묶습니다.
- 위계 · 목록을 훑을 때 구분되는 단어를 제목 앞에 둡니다.
- 간격 · 바깥 20px에서 여백 12px를 빼 썸네일 반경을 8px로 맞춥니다. 제목은 본문 열에서 줄을 바꿉니다.
- 적용 · 항목별 목적지를 연결하고 화면에 반복되는 분류는 생략합니다.

**접근성** · 실제 이동 목적지를 href로 전달하세요.

**함께 쓰는 요소** · [Thumbnail](https://wondesignstudio.github.io/roots/components/Thumbnail.md), [Badge](https://wondesignstudio.github.io/roots/components/Badge.md)

## React

```tsx
import { ListCard } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <ListCard onAction={()=>console.log("선택")} title={"숲길에서 보낸 하루"} description={"기록 12개"} badge={"추천"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/ListCard) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
