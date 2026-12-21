# SkipLink · 본문 바로가기

Roots 0.9.0 · Atoms · Roots

키보드 사용자가 반복되는 메뉴를 건너뛰고 본문으로 이동합니다. 페이지 첫 요소로 두고 본문에 일치하는 id와 tabIndex={-1}을 지정하세요. 예제는 항상 표시하며 누르면 사용 기준으로 이동합니다.

고정 헤더가 이동한 제목을 가리지 않도록 여백을 확보하세요.

**접근성** · 첫 Tab에서 표시하고 Enter로 본문에 초점을 옮깁니다.

## React

```tsx
import { SkipLink } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <>
    <SkipLink targetId={"content"}>{"본문 바로가기"}</SkipLink>
    <main id="content" tabIndex={-1}>본문</main>
  </>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/SkipLink) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/web.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
