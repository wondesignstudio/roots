# Tabs · 탭

Roots 0.11.1 · Molecules · Navigations

같은 맥락의 내용을 전환합니다. 같은 화면에서 관련 정보를 나눌 때 사용하세요.

items와 panels는 같은 순서와 개수를 유지하세요.

## 디자인

- 구성 · 탭 목록 / 선택선 / 콘텐츠 패널
- 상태 · 대기 / 포커스 / 활성
- 동작과 표시 · 탭 제목 전체를 눌러 연결된 패널로 전환합니다.
- 위계 · 같은 깊이의 내용만 놓습니다. 별도 주소로 이동하면 탐색 링크를 씁니다.
- 간격 · 선택선과 본문 사이 여백은 패널에서 한 번만 줍니다.
- 적용 · 항목과 패널의 순서와 개수를 일치시키고 처음 열 탭을 지정합니다.

**접근성** · 방향키와 Home, End로 선택합니다. Tab으로 본문에 이동합니다.

## React

```tsx
import { Tabs } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Tabs label={"프로젝트"} items={["전체","진행 중","완료"]} panels={["프로젝트 12개","진행 중인 프로젝트 8개","완료한 프로젝트 4개"]} initial={0} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Tabs) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
