# 인터랙션 동작 확인 (자동 측정)

- 측정: 2026. 12. 24. 오후 3:17:50 · 대상: https://ignim-h.github.io/codyssey-portfolio/ · Microsoft Edge(headless)로 실제 클릭·스크롤·입력을 하고 DOM 상태를 읽어 확인
- 결과: **23/23개 통과**

| 기능 | 조작 | 확인한 결과 | 통과 |
| --- | --- | --- | --- |
| 스크롤 | 맨 위 (0px) | 헤더 .scrolled=false, 맨 위로 버튼 .visible=false | ✅ |
| 스크롤 | 100px 내림 (60px 기준 넘음, 300px 기준 안 넘음) | 헤더 .scrolled=true, 맨 위로 버튼 .visible=false | ✅ |
| 스크롤 | 450px 내림 (300px 기준 넘음) | 헤더 .scrolled=true, 맨 위로 버튼 .visible=true | ✅ |
| 맨 위로 버튼 | 버튼 클릭 | scrollY=0, 버튼 .visible=false | ✅ |
| 스크롤 애니메이션 | 첫 화면 | .reveal 5개 중 0개 보임, Skills 카드는 아직 숨김 | ✅ |
| 스크롤 애니메이션 | Skills 로 스크롤 | Skills .reveal 3/3개에 .is-visible, 전체 3/5개 | ✅ |
| 스크롤 애니메이션 | 다시 위로 올라감 | .is-visible 유지 3개 (한 번 나타나면 관찰 해제) | ✅ |
| 다크 모드 | 저장값 없음 + OS 다크 | data-theme=dark (OS 설정을 따름) | ✅ |
| 다크 모드 | 저장값 없음 + OS 를 라이트로 바꿈 | data-theme=light (새로고침 없이 바로 따라감) | ✅ |
| 다크 모드 | 토글 클릭 | data-theme=dark, localStorage.theme=dark | ✅ |
| 다크 모드 | 새로고침 (OS 는 라이트) | data-theme=dark (저장값이 OS 설정보다 우선) | ✅ |
| 다크 모드 | 라이트로 바꾸고 새로고침 (OS 는 다크) | data-theme=light, 저장값=light | ✅ |
| 폼 검증 | 메시지 칸에 2자 입력 중 (아직 칸을 떠나지 않음) | 에러 표시 없음 (아직 안 건드린 칸) | ✅ |
| 폼 검증 | 다른 칸으로 이동 (focusout) | 메시지 칸 아래: "메시지는 10자 이상 적어 주세요. (지금 2자)" | ✅ |
| 폼 검증 | 이어서 입력 → 10자 이상 (input) | 에러가 바로 사라짐 (칸을 떠나지 않아도) | ✅ |
| 폼 검증 | 이름·이메일 비운 채 제출 (submit) | 에러 2칸 표시, 포커스 → #name | ✅ |
| 햄버거 메뉴 | 390px 첫 화면 | 햄버거 버튼 보임=true, 메뉴 열림=false | ✅ |
| 햄버거 메뉴 | 버튼 탭 | 메뉴 .active=true, aria-expanded=true | ✅ |
| 햄버거 메뉴 | Esc | 메뉴 열림=false | ✅ |
| 햄버거 메뉴 | 메뉴 안 링크 탭 | 메뉴 닫힘=true, 위치=#projects 근처 | ✅ |
| 햄버거 메뉴 | 1024px 로 넓힘 | 햄버거 버튼 보임=false | ✅ |
| Projects (성공 상태) | GitHub API 응답 후 | 카드 35개 렌더링, "7개 프로젝트", 필터 버튼: 전체 / Python / JavaScript / Shell / 기타 | ✅ |
| Projects 필터 | "Python" 버튼 클릭 | 카드 35개 → 15개, "3개 프로젝트" | ✅ |

| 450px 스크롤: 헤더 배경 + 맨 위로 버튼 | Skills 로 스크롤 직후 (떠오르는 중) | 1.2초 뒤 (다 나타남) |
| --- | --- | --- |
| ![스크롤 상태](screenshots/interaction-scroll.png) | ![나타나는 중](screenshots/interaction-reveal-during.png) | ![다 나타남](screenshots/interaction-reveal-after.png) |
