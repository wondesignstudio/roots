# Thumbnail · 썸네일

Roots 0.11.1 · Atoms · Contents

정해진 비율로 미디어를 미리 보여줍니다. 16:9, 4:3, 1:1 가운데 한 비율을 고릅니다. src를 생략하거나 불러오지 못하면 쿨그레이 바탕에 이미지 아이콘을 표시합니다.

잘려도 안전한 이미지를 선택하세요.

## 디자인

- 구성 · 이미지 영역 / 대체 그림 / 영상 시간
- 상태 · 정상 / 누락 / 불러오기 실패
- 동작과 표시 · 이미지 자체는 표시 전용입니다. 이동은 상위 카드에 연결합니다.
- 위계 · 원본이 없으면 눈에 띄지 않는 대체 그림으로 자리를 유지합니다.
- 간격 · 단독으로 쓸 때는 반경 12px, 카드 안에서는 여백을 뺀 8px로 맞춥니다.
- 적용 · 가로형과 정사각형 중 원본에 맞는 비율을 고르고 영상에만 시간을 표시합니다.

**접근성** · 정보를 담은 이미지에는 내용에 맞는 alt를 제공합니다.

**함께 쓰는 요소** · [PlayBadge](https://wondesignstudio.github.io/roots/components/PlayBadge.md)

## React

```tsx
import { Thumbnail } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Thumbnail alt={"이미지 없음"} ratio={"landscape"} duration={""} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Thumbnail) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/collections.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
