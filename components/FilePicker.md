# FilePicker · 파일 선택

Roots 0.11.0 · Molecules · Roots

기기의 파일을 선택하고 선택을 취소합니다. 여러 파일을 고르려면 다중 선택을 켜세요. 선택한 파일은 이 예제에서 전송하지 않습니다.

파일 선택을 업로드 성공으로 표시하지 마세요.

## 디자인

- 구성 · 선택 버튼 / 선택한 파일명
- 상태 · 미선택 / 선택 / 취소 / 비활성
- 동작과 표시 · 버튼으로 기기의 파일 창을 엽니다. 전송은 별도 단계입니다.
- 위계 · 첨부 조건을 선택 전에 안내하고 선택 결과를 바로 아래 표시합니다.
- 간격 · 긴 파일명도 확장자를 확인할 공간을 확보합니다.
- 적용 · 하나만 받을 때 multiple을 끄고 전송 상태가 필요하면 FileUpload를 씁니다.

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

[동작 확인](https://wondesignstudio.github.io/roots/#/FilePicker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/essentials.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
