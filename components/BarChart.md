# BarChart · 막대 차트

Roots 0.11.1 · Molecules · Roots

날짜별 추이와 항목별 비율을 비교합니다. 세로 막대 아래에 모든 날짜의 값을 표시합니다. 가로 막대는 분자와 분모를 함께 보여 줍니다. 기간 전환과 집계는 제품에서 처리하세요.

실제 0과 수집 전(pending), 누락(null)을 구분하세요. 분모가 없거나 0이면 비율은 —입니다.

## 디자인

- 구성 · 항목명 / 막대 / 원래 수치 / 단위
- 상태 · 실제 0 / 수집 전 / 누락 / 분모 0
- 동작과 표시 · 날짜와 값을 바로 읽게 합니다. 마우스를 올려야만 수치가 보이는 구성은 피합니다.
- 위계 · 시간 흐름은 세로, 항목별 비율은 가로로 비교합니다.
- 간격 · 28일 표시는 눈금을 줄여도 전체 날짜별 원래 수치를 유지합니다.
- 적용 · 0은 숫자, 수집 전은 pending, 누락은 null로 전달합니다. 분모가 0이면 비율은 —입니다.

**접근성** · 날짜와 실제 수치를 목록으로 읽습니다. 오늘은 문구로도 표시하고 긴 항목명은 줄을 바꿉니다.

## React

```tsx
import { BarChart } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  return <BarChart variant="daily" label="7일 방문 수" data={[
  {
    "date": "2026-12-15",
    "value": 84,
    "today": false
  },
  {
    "date": "2026-12-16",
    "value": 0,
    "today": false
  },
  {
    "date": "2026-12-17",
    "value": null,
    "today": false
  },
  {
    "date": "2026-12-18",
    "value": "pending",
    "today": false
  },
  {
    "date": "2026-12-19",
    "value": 175,
    "today": false
  },
  {
    "date": "2026-12-20",
    "value": 142,
    "today": false
  },
  {
    "date": "2026-12-21",
    "value": 118,
    "today": true
  }
]} />
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/BarChart) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/metrics.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
