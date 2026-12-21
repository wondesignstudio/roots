# Progress · 진행률

Roots 0.11.0 · Atoms · Navigations

전체 작업 중 마친 비율을 표시합니다. 분모가 정해진 작업에만 사용하세요.

시간을 추정해 임의로 채우지 마세요.

## 디자인

- 구성 · 작업 이름 / 트랙 / 진행 막대
- 형태 · 전체 작업 중 완료한 양을 나타냅니다. 같은 길이의 트랙에서 0%, 50%, 100%를 비교하세요.
- 상태 · 시작 / 진행 중 / 완료
- 동작과 표시 · 읽기 전용입니다. 진행률 변경은 실제 작업에서 전달합니다.
- 위계 · 진행량을 알 때 사용합니다. 전체량을 모를 때는 Loading을 씁니다.
- 간격 · 비교하는 막대는 출발점과 전체 길이를 맞춥니다.
- 적용 · 0부터 100까지의 값을 전달하고 실패는 별도 오류 문구로 알립니다.

**접근성** · 0 이상 100 이하의 숫자와 작업 이름을 전달합니다.

## React

```tsx
import { Progress } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Progress label={"파일 업로드"} value={64} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Progress) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
