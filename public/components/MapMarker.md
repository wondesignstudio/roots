# MapMarker · 지도 핀과 묶음

Roots 0.11.1 · Molecules · Roots

장소 하나는 핀으로, 모여 있는 장소는 숫자로 표시합니다. 핀은 onPreview, 묶음은 onZoom을 호출합니다. atMaxZoom에서는 onList로 같은 위치의 목록을 엽니다. 좌표와 확대 수준은 지도에서 관리하세요.

표시 숫자와 실제 목록 개수를 일치시키세요. 지도 아이콘 자체에 키보드 초점을 중복 지정하지 마세요.

## 디자인

- 구성 · 핀 또는 묶음 / 개수 / 선택선
- 상태 · 단일 / 묶음 / 선택 / 최대 확대
- 동작과 표시 · 단일 핀은 미리보기, 묶음은 확대, 최대 확대에서는 위치별 목록을 엽니다.
- 위계 · 선택한 위치가 지도 위에서 또렷하도록 가장자리와 포커스를 유지합니다.
- 간격 · 48 × 48px 예제의 중심은 24px입니다. 세 자리 숫자까지 확인합니다.
- 적용 · 좌표와 확대는 지도에서 처리하고 창을 닫으면 선택했던 핀으로 돌아옵니다.

**접근성** · 시설명이나 ‘12곳 보기’로 읽습니다. 닫을 때 전달받은 버튼이나 ref에 focus()를 호출하세요.

## React

```tsx
import { useState } from "react"
import { MapMarker } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [active,setActive]=useState<HTMLButtonElement|null>(null)
  const [max,setMax]=useState(false)
  return <div>
     <MapMarker kind="pin" name="중앙 수영장" selected={active ? active.dataset.kind==="pin" : false} onPreview={e=>setActive(e.currentTarget)} />
     <MapMarker kind="cluster" count={12} selected={active?.dataset.kind==="cluster"} atMaxZoom={max}
       onZoom={()=>{setActive(null);setMax(true)}} onList={e=>setActive(e.currentTarget)} />
     {max && !active && <p role="status">최대 확대입니다. 묶음을 다시 누르면 목록이 열립니다.</p>}
     {active && <div role="region" aria-label="선택 결과">
       {active.dataset.action==="list" ? "같은 위치의 시설 목록" : "중앙 수영장 미리보기"}
       <button type="button" autoFocus onClick={()=>{active.focus();setActive(null)}}>닫기</button>
     </div>}
    </div>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/MapMarker) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/metrics.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
