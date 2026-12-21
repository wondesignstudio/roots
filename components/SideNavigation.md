# SideNavigation · 사이드 메뉴

Roots 0.11.1 · Organisms · Roots

그룹별로 펼치고 접을 수 있는 세로 메뉴입니다. 현재 경로에 해당하는 그룹을 자동으로 펼칩니다. 모바일에서는 서랍 안에 넣고 닫을 때 초점을 돌려주세요.

한 문서의 절을 이동할 때는 InPageNavigation을 사용하세요.

## 디자인

- 구성 · 그룹 제목 / 하위 링크 / 현재 위치
- 상태 · 접힘 / 펼침 / 현재 경로
- 동작과 표시 · 그룹을 열고 각 링크로 이동합니다. 펼침과 이동을 분리합니다.
- 위계 · 현재 페이지가 속한 그룹을 찾아보기 쉽게 유지합니다.
- 간격 · 하위 항목의 들여쓰기를 일정하게 두고 긴 항목은 줄을 바꿉니다.
- 적용 · 현재 경로를 실제 링크와 동일하게 지정합니다.

**접근성** · 버튼의 펼침 상태와 현재 페이지를 전달합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md)

## React

```tsx
import { SideNavigation } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <SideNavigation label={"제품 탐색"} groups={[{"title":"기본 요소","links":[{"label":"버튼","href":"#/Button"},{"label":"스위치","href":"#/Switch"}]},{"title":"콘텐츠","links":[{"label":"카드","href":"#/Card"},{"label":"썸네일","href":"#/Thumbnail"}]}]} current={"#/Button"} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SideNavigation) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/explore.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
