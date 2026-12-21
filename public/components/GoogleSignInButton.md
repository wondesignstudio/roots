# GoogleSignInButton · Google 로그인 버튼

Roots 0.10.2 · Atoms · Roots

Google 계정으로 서비스를 계속 이용합니다. 인증은 onClick에서 시작하고 요청 중에는 loading을 켜세요. 취소·실패 시 finally에서 해제하세요. 예제는 실제 계정에 연결하지 않습니다.

Google 다색 G와 흰색 배경, 테두리, 로고 간격은 제품 테마로 변경하지 마세요.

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
