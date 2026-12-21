# FileUpload · 파일 업로드

Roots 0.9.0 · Organisms · Roots

파일별 전송 진행률을 확인하고 취소하거나 다시 시도합니다. 예제는 기기 안에서 동작합니다. 제품에서는 multipartUpload의 경로를 서버 주소로 교체하거나 upload 함수를 제공하세요.

서버에서 파일 종류와 크기, 권한을 검증하세요. 목록에서 제거해도 서버 파일은 삭제되지 않습니다.

**접근성** · 키보드로 선택할 수 있으며 각 전송 상태와 진행률을 표시합니다.

**함께 쓰는 요소** · [Button](https://wondesignstudio.github.io/roots/components/Button.md), [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md), [Progress](https://wondesignstudio.github.io/roots/components/Progress.md)

## React

```tsx
import { FileUpload, multipartUpload } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <FileUpload upload={multipartUpload("/api/uploads")} label={"첨부 파일"} multiple disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FileUpload) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/upload.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
