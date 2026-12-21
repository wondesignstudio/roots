# Link · 본문 링크

Roots 0.11.0 · Atoms · Roots

같은 사이트의 문서나 다른 웹페이지로 이동합니다. 목적지를 설명하는 문구에 실제 주소를 연결하세요. 새 탭으로 열면 화살표와 안내를 제공합니다.

저장이나 삭제처럼 페이지를 이동하지 않는 작업에는 Button을 쓰세요.

## 디자인

- 구성 · 목적지 문구 / 주소
- 상태 · 기본 / 포커스 / 이동
- 동작과 표시 · 문구 전체에서 목적지로 이동합니다. 새 탭 열기 같은 브라우저 기능을 보존합니다.
- 위계 · 링크만 따로 읽어도 목적지가 드러나게 씁니다.
- 간격 · 인접한 링크는 구분하고 문단 속 링크는 주변 행간을 유지합니다.
- 적용 · 새 창이 꼭 필요하면 문구로 미리 안내합니다.

**접근성** · 키보드로 접근하고 Enter로 이동할 수 있는 a 요소를 사용합니다.

## React

```tsx
import { Link } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Link href={"#/foundation/color"} newTab={false}>{"컬러 파운데이션"}</Link>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Link) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/web.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
