# Tabs · 탭

Roots 0.9.0 · Molecules · Navigations

같은 맥락의 내용을 전환합니다. 같은 화면에서 관련 정보를 나눌 때 사용하세요.

items와 panels는 같은 순서와 개수를 유지하세요.

**접근성** · 방향키와 Home, End로 선택합니다. Tab으로 본문에 이동합니다.

## React

```tsx
import { Tabs } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Tabs label={"프로젝트"} items={["전체","진행 중","완료"]} panels={["프로젝트 12개","진행 중인 프로젝트 8개","완료한 프로젝트 4개"]} initial={0} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Tabs) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/molecules.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
