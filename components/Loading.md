# Loading · 로딩

Roots 0.11.1 · Atoms · Loading

완료 시점을 모르는 작업의 대기를 알립니다. 실제 작업 중에만 노출하세요.

완료 비율을 알면 Progress를 사용하세요.

## 디자인

- 구성 · 회전 표시 / 작업 이름
- 상태 · 대기 / 진행 / 종료
- 동작과 표시 · 읽기 전용입니다. 중복 요청 차단은 실행 버튼이 맡습니다.
- 위계 · 동시에 여러 요청이 있으면 사용자가 기다리는 영역 단위로 표시합니다.
- 간격 · 로딩 전후 같은 공간을 확보해 버튼과 본문이 움직이지 않게 합니다.
- 적용 · 문구를 숨겨도 label에 어떤 작업을 기다리는지 남깁니다.

**접근성** · 동작 줄이기 환경에서도 이름은 유지합니다.

## React

```tsx
import { Loading } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Loading label={"불러오는 중"} showLabel size={24} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Loading) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/feedback.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
