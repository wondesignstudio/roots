# Roots · v0.9.0

## 화면을 만들 때

프로젝트의 브랜드와 기존 화면을 먼저 확인하세요. 알림 설정 화면을 만든다면 SettingsPage에서 SettingsLayout, NotificationSettings, SettingRow, Switch 순으로 살펴보세요. 필요한 범위만 조합합니다. 실제 속성은 패키지의 lib/*.d.ts에서 확인할 수 있습니다.

데모의 로컬 저장과 모의 전송을 제품 API로 교체하세요. 실제 팝업에는 사용자가 여닫는 동작과 키보드 초점 복귀가 필요합니다. 320px부터 긴 문구, 다크 모드, 키보드 조작, 로딩, 실패, 재시도를 확인하고 테스트한 환경을 기록하세요.

## 시스템을 수정할 때

Node 22.12 이상에서 npm ci로 의존성을 설치하세요. npm run dev로 문서를 열고 npm run generate로 참조 파일을 갱신합니다. API와 예제는 src/kit 및 src/docs/code.ts에서 관리합니다. 배포 전 npm run verify와 npm run smoke를 실행하고 기존 릴리스와 달라진 점을 기록하세요. npm run build는 상대 경로를 사용하므로 하위 경로에서도 문서를 제공할 수 있습니다.
