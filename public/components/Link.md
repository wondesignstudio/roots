# Link · 본문 링크

Roots 0.9.0 · Atoms · Roots

같은 사이트의 문서나 다른 웹페이지로 이동합니다. 목적지를 설명하는 문구에 실제 주소를 연결하세요. 새 탭으로 열면 화살표와 안내를 제공합니다.

저장이나 삭제처럼 페이지를 이동하지 않는 작업에는 Button을 쓰세요.

**접근성** · 키보드로 접근하고 Enter로 이동할 수 있는 a 요소를 사용합니다.

## React

```tsx
import { Link } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Link href={"#/foundation/color"} newTab={false}>{"컬러 파운데이션"}</Link>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Link) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/web.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
