# ProgressTracker · 단계 표시

Roots 0.9.0 · Molecules · Navigations

작업 순서와 현재 단계를 보여줍니다. 현재 단계를 1부터 지정하세요.

완료율과 단계 순서를 혼용하지 마세요.

**접근성** · 현재 단계는 aria-current로 표시합니다.

## React

```tsx
import { ProgressTracker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <ProgressTracker items={["기본 정보","세부 설정","확인"]} step={2} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/ProgressTracker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/v0.9.0/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
