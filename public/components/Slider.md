# Slider · 슬라이더

Roots 0.11.0 · Atoms · Selection And Input

범위 안에서 값을 조정합니다. 드래그와 방향키를 지원합니다. 조정한 숫자를 함께 보여 주세요.

정확한 값을 직접 입력해야 한다면 입력창을 함께 제공하세요.

## 디자인

- 구성 · 트랙 / 손잡이 / 입력 이름
- 상태 · 기본 / 조절 중 / 비활성
- 동작과 표시 · 손잡이를 움직이거나 키보드로 값을 조절합니다.
- 위계 · 상대적인 크기를 조절할 때 씁니다. 정확한 값이 중요하면 숫자도 표시합니다.
- 간격 · 양쪽 끝에서도 손잡이와 포커스가 잘리지 않게 둡니다.
- 적용 · 최솟값, 최댓값과 한 번에 움직일 단위를 같은 기준으로 지정합니다.

**접근성** · 입력 이름과 최솟값, 최댓값을 확인합니다.

## React

```tsx
import { Slider } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <Slider label={"음량"} defaultValue={48} disabled={false} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/Slider) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/atoms.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
