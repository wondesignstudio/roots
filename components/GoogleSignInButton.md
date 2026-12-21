# GoogleSignInButton · Google 로그인 버튼

Roots 0.11.1 · Atoms · Roots

Google 계정으로 서비스를 계속 이용합니다. 인증은 onClick에서 시작하고 요청 중에는 loading을 켜세요. 취소·실패 시 finally에서 해제하세요. 예제는 실제 계정에 연결하지 않습니다.

Google 다색 G와 흰색 배경, 테두리, 로고 간격은 제품 테마로 변경하지 마세요.

## 디자인

- 구성 · 공식 G / 한국어 문구 / 버튼 면
- 상태 · 기본 / 포커스 / 연결 중 / 취소 / 실패
- 동작과 표시 · 로고와 문구 전체로 로그인합니다. 연결 중에는 추가 요청을 막습니다.
- 위계 · 다른 로그인 수단과 동등하게 배치하고 공식 색을 유지합니다.
- 간격 · 높이 40px, 로고 영역 20px, 좌우 12px입니다. 로고와 문구 사이 10px은 Google 전용입니다.
- 적용 · 인증은 제품에서 처리합니다. 취소나 실패 시 잠금을 풀고 다시 시도하게 합니다.

**접근성** · 키보드로 실행할 수 있습니다. 연결 중 aria-busy와 disabled가 적용되며 결과는 제품의 상태 문구로 안내하세요.

## React

```tsx
import { useState } from "react"
import { GoogleSignInButton } from "@roots/ui"
import "@roots/ui/style.css"

export default function Example() {
  const [busy,setBusy]=useState(false)
  const [message,setMessage]=useState("")
  async function start(){
    if(busy) return
    setBusy(true)
    setMessage("연결 중")
    try{
      // 실제 제품에서는 이 부분을 인증 요청으로 교체하세요.
      await new Promise(resolve=>setTimeout(resolve,800))
      setMessage("연결 취소")
    } catch {setMessage("다시 시도하세요")}
    finally {setBusy(false)}
  }
  return <div><GoogleSignInButton onClick={start} loading={busy || false} disabled={false} /><p role="status">{message}</p></div>
}
```

[동작 확인](https://wondesignstudio.github.io/roots/#/GoogleSignInButton) · [원본과 타입](https://github.com/wondesignstudio/roots/blob/main/src/kit/metrics.tsx) · [규격](https://wondesignstudio.github.io/roots/policy.json)
