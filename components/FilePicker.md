# FilePicker · 파일 선택

Roots 0.9.0 · Molecules · Roots

기기의 파일을 선택하고 선택을 취소합니다. 여러 파일을 고르려면 다중 선택을 켜세요. 선택한 파일은 이 예제에서 전송하지 않습니다.

파일 선택을 업로드 성공으로 표시하지 마세요.

**접근성** · 키보드로 파일 창을 열 수 있고 취소하면 포커스가 파일 선택으로 돌아옵니다.

**함께 쓰는 요소** · [IconButton](https://wondesignstudio.github.io/roots/components/IconButton.md)

## React

```tsx
import { FilePicker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <FilePicker onFilesChange={files=>console.log(files.length)} label={"파일 선택"} multiple={false} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/FilePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
