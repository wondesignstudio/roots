# ProgressTracker · 단계 표시

Roots 0.11.0 · Molecules · Navigations

작업 순서와 현재 단계를 보여줍니다. 현재 단계를 1부터 지정하세요.

완료율과 단계 순서를 혼용하지 마세요.

## 디자인

- 구성 · 단계 번호 / 단계명 / 현재 단계
- 상태 · 완료 / 현재 / 예정
- 동작과 표시 · 단계 진행을 보여줍니다. 다음 이동은 별도 행동으로 제공합니다.
- 위계 · 지금 해야 할 일을 가장 분명하게 표시합니다.
- 간격 · 긴 단계명이 다음 번호를 덮지 않게 짧은 명사로 정리합니다.
- 적용 · 입력 검증이 끝난 뒤에만 다음 단계로 갱신합니다.

**접근성** · 현재 단계는 aria-current로 표시합니다.

## React

```tsx
import { ProgressTracker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <ProgressTracker items={["기본 정보","세부 설정","확인"]} step={2} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/ProgressTracker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/navigation.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
