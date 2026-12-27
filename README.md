# ignim 포트폴리오 — 나를 소개하는 웹페이지

외부 라이브러리 없이 **순수 HTML · CSS · JavaScript** 만으로 만든 반응형 포트폴리오 사이트입니다.
GitHub API 로 제 공개 저장소를 실시간으로 불러오고, 다크 모드 · 햄버거 메뉴 · 스크롤 애니메이션 · 폼 검증이
모두 **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름으로 동작합니다.

- **배포 URL**: https://ignim-h.github.io/codyssey-portfolio/
- **저장소**: https://github.com/ignim-H/codyssey-portfolio
- 코디세이 AI/SW 기초 · 웹 기초와 프론트엔드 미션 1-1

> **v2 리뉴얼 (2026-12-27)** — 1-1 이후에 한 미션(1-2, 2-1, 3-1, 3-2, 3-3)을 넣고 디자인을 "커밋 그래프" 콘셉트로 바꿨습니다.
> 대표 작업 3개(문제 → 한 일 → 결과 + 실제 실행 출력), 미션 9개 타임라인, 기술별 "쓴 곳" 연결이 새로 들어갔고, 1-1 의 기능은 모두 그대로 동작합니다.
> 계획·조사·디자인: [docs/renewal/plan.md](docs/renewal/plan.md) · QA 결과(24항목): [docs/renewal/qa.md](docs/renewal/qa.md) · 공개 문구와 FAQ: [docs/renewal/launch.md](docs/renewal/launch.md)
> 아래 1장부터의 상세 설명과 캡처는 **1-1 제출본** 기준입니다. 제출본 코드는 태그 [`v1.0-mission`](https://github.com/ignim-H/codyssey-portfolio/tree/v1.0-mission)에 그대로 있습니다.

| v2 데스크톱 | v2 모바일 | v2 다크 모드 |
| --- | --- | --- |
| ![v2 데스크톱 첫 화면](docs/renewal/screens/desktop-hero.png) | ![v2 모바일 첫 화면](docs/renewal/screens/mobile-hero.png) | ![v2 다크 모드](docs/renewal/screens/desktop-dark.png) |

![1-1 제출본 데스크톱 첫 화면](docs/screenshots/desktop-hero.png)

---

## 1. 사용 기술

| 구분 | 사용 |
| --- | --- |
| 마크업 | HTML5 시맨틱 태그 (`header` `nav` `main` `section` `article` `footer`) |
| 스타일 | CSS3 — 변수(`:root`), Flexbox, Grid(`auto-fit` + `minmax`), 미디어 쿼리, transition, keyframes |
| 스크립트 | JavaScript ES6+ — `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`, `fetch` + `async`/`await`, `IntersectionObserver`, `localStorage` |
| 외부 API | GitHub REST API `GET /users/ignim-H/repos` (인증 없음) |
| 허용된 외부 리소스 | Google Fonts (Noto Sans KR, JetBrains Mono) |
| 개발 환경 | VS Code + Live Server (`.vscode/extensions.json` 에 추천 확장으로 등록) |
| 배포 | GitHub Pages (`main` 브랜치 루트) |

React · Vue · jQuery · Bootstrap · Tailwind 등 **라이브러리/프레임워크는 쓰지 않았습니다.**

## 2. 실행 방법

```bash
git clone https://github.com/ignim-H/codyssey-portfolio.git
cd codyssey-portfolio
code .        # VS Code 로 열기 → 오른쪽 아래 "Go Live" (Live Server) 클릭
```

- Live Server 가 `http://127.0.0.1:5500/` 에서 페이지를 열고, 파일을 저장할 때마다 자동으로 새로고침합니다.
- `index.html` 을 더블클릭해서 열어도 동작하지만, 실제 배포 환경과 같게 확인하려면 Live Server 를 권장합니다.

## 3. 폴더 구조

```
codyssey-portfolio/
├── index.html            # 메인 페이지 (시맨틱 마크업, 6개 섹션)
├── css/
│   └── style.css         # 변수 → 기본 → 컴포넌트 → 768px → 1024px 순서 (모바일 퍼스트)
├── js/                   # 기능별로 파일을 나눔. 모두 defer 로 연결
│   ├── theme.js          # 다크 모드 + localStorage + 시스템 설정 감지
│   ├── nav.js            # 햄버거 메뉴, 부드러운 스크롤, 스크롤 상태(헤더/맨 위로 버튼)
│   ├── reveal.js         # Intersection Observer 스크롤 애니메이션
│   ├── projects.js       # GitHub API → 카드 렌더링, 로딩/성공/에러/빈 상태, 언어 필터
│   ├── form.js           # 문의 폼 유효성 검사
│   ├── typing.js         # Hero 타이핑 효과 (보너스)
│   └── main.js           # 위 기능들을 순서대로 초기화하는 시작점
├── images/
│   ├── profile.svg       # 프로필 일러스트 (직접 그린 SVG)
│   └── favicon.svg
├── docs/screenshots/     # README 스크린샷
└── .vscode/              # Live Server 추천 확장 + 포트 설정
```

**JS 파일별 책임** (한 파일 = 한 기능. 서로의 변수를 직접 건드리지 않고, `main.js` 만 모두를 부른다)

| 파일 | 가진 상태 | 바꾸는 화면 | 다른 파일과의 경계 |
| --- | --- | --- | --- |
| `theme.js` | `themeState.theme` | `<html data-theme>`, 토글 아이콘·`aria-pressed` | 색은 CSS 변수가 바꾸므로 다른 JS 는 테마를 몰라도 됨 |
| `nav.js` | `navState.menuOpen`, `scrolled`, `showTopButton` | 메뉴 `.active`, 헤더 `.scrolled`, 맨 위로 버튼 `.visible` | 스크롤 위치만 읽고 섹션 내용은 건드리지 않음 |
| `reveal.js` | (상태 없음, 관찰자가 한 번만 표시) | 섹션 `.is-visible` | `.reveal` 클래스만 보고 동작 → 어떤 섹션에도 붙일 수 있음 |
| `projects.js` | `projectState.status`, `repos`, `filter` | Projects 목록·필터 버튼·상태 안내 | GitHub API 를 부르는 유일한 파일 |
| `form.js` | `formState.values`, `touched`, `errors`, `submitted` | 칸별 에러 문구·테두리·성공 메시지 | 폼 안에서만 이벤트를 받음 |
| `typing.js` | `typingState` (문장 번호, 글자 수, 지우는 중인지) | Hero 의 한 줄 | 동작 줄이기 설정이면 스스로 멈춤 |
| `main.js` | 없음 | 푸터 연도만 | 모든 스크립트가 `defer` 라 DOM 이 준비된 뒤 실행됨 → `initTheme()` → `initNav()` → … 순서로 시작만 시킴 |

## 4. 구현 기능

### 4-1. 섹션 구성 (시맨틱 마크업)

| 섹션 | 태그 | 내용 |
| --- | --- | --- |
| Header | `<header>` > `<nav>` | 로고(왼쪽) · 메뉴 앵커 링크(오른쪽) · 다크 모드 버튼 · 햄버거 버튼 |
| Hero | `<section id="hero">` | 인사말, 타이핑 효과, CTA 버튼 2개 (프로젝트 보기 / 연락하기) |
| About | `<section id="about">` | 자기소개, 프로필 이미지(`alt` 포함), 핵심 정보 |
| Skills | `<section id="skills">` > `<article>` ×3 | Web / Language / Tools 기술 스택 |
| Projects | `<section id="projects">` > `<article>` (JS 생성) | GitHub API 카드 + 언어 필터 |
| Contact | `<section id="contact">` > `<form>` | 이름 · 이메일 · 메시지, `label for` ↔ `input id` 연결 |
| Footer | `<footer>` | 저작권(연도 자동), GitHub 링크 |

### 4-2. 인터랙션과 기준값

| 기능 | 동작 | 기준값 |
| --- | --- | --- |
| 햄버거 메뉴 | 768px 미만에서 버튼 클릭 → `classList.toggle('active')` 로 열고 닫음. 메뉴 클릭·Esc 로도 닫힘 | 768px |
| 부드러운 스크롤 | 모든 `#` 링크 클릭 → `preventDefault()` → `scrollIntoView({ behavior: 'smooth' })` | 고정 헤더 높이 64px 만큼 `scroll-padding-top` |
| 네비게이션 배경 변경 | 스크롤이 기준 이상이면 헤더에 `.scrolled` (진한 배경 + 그림자) | **60px** (`NAV_SCROLLED_AT`) |
| 맨 위로 버튼 | 스크롤이 기준 이상이면 `.visible`, 클릭 시 맨 위로 부드럽게 이동 | **300px** (`TOP_BUTTON_AT`) |
| 다크 모드 | 버튼 클릭 → `<html data-theme="dark">` → CSS 변수 교체. `localStorage` 에 저장되어 새로고침 후 유지 | 저장값이 없으면 OS 설정 |
| 스크롤 애니메이션 | 요소가 일정 비율 이상 보이면 `.is-visible` → 아래에서 떠오름. 한 번 나타나면 관찰 해제 | **threshold 0.2** (`REVEAL_THRESHOLD`) |
| 폼 검증 | 필수값, 이메일 형식, 메시지 10자 이상. 에러 문구는 각 입력칸 바로 아래에 표시 | 메시지 최소 10자 |
| 움직임 줄이기 | OS 의 "동작 줄이기" 설정이면 애니메이션·부드러운 스크롤·타이핑을 끔 | `prefers-reduced-motion` |

**다크 모드 우선순위**: ① 사용자가 버튼으로 고른 값(`localStorage.theme`) → ② 저장값이 없으면 OS 설정(`prefers-color-scheme`) → ③ 둘 다 없으면 라이트.
한 번이라도 버튼을 누르면 그 값이 OS 설정보다 우선합니다. 고른 적이 없으면 OS 설정이 바뀌는 순간 새로고침 없이 따라갑니다(`matchMedia(...).addEventListener('change')`).

**폼 검증이 반응하는 시점**

| 이벤트 | 하는 일 | 사용자가 보는 것 |
| --- | --- | --- |
| `input` (글자를 칠 때마다) | 값을 저장하고 **바로 다시 검사** | 이미 건드린 칸이면 에러가 실시간으로 생기거나 사라짐. 아직 안 건드린 칸은 조용함 |
| `focusout` (칸을 떠날 때) | 그 칸을 "건드림(touched)" 으로 표시 | 이때부터 그 칸의 에러 문구가 보임 (입력 도중에 빨간 글씨가 뜨지 않게) |
| `submit` (보내기) | 세 칸 모두 건드림으로 표시 + 전체 검사 | 틀린 칸이 있으면 모든 에러 표시 + **첫 번째 틀린 칸으로 포커스**, 모두 맞으면 입력칸 초기화 + 성공 메시지 |

**동작 확인 기록**: 위 기능을 배포 사이트에서 실제로 클릭·스크롤·입력해 DOM 상태를 읽은 결과가 [docs/interaction-check.md](docs/interaction-check.md) 에 있습니다.
<!-- CHECK:START -->
> 자동 확인 결과: **23/23개 통과** (햄버거 메뉴·스크롤 헤더·맨 위로 버튼·스크롤 애니메이션·다크 모드 우선순위·폼 반응 시점·Projects 성공/필터)
<!-- CHECK:END -->

| 450px 스크롤: 헤더 배경 + 맨 위로 버튼 | Skills 로 스크롤 직후 (떠오르는 중) | 1.2초 뒤 (다 나타남) |
| --- | --- | --- |
| ![스크롤 상태](docs/screenshots/interaction-scroll.png) | ![나타나는 중](docs/screenshots/interaction-reveal-during.png) | ![다 나타남](docs/screenshots/interaction-reveal-after.png) |

햄버거 메뉴는 [7. 스크린샷](#7-스크린샷)의 "햄버거 메뉴 열림", 폼은 "문의 폼" 캡처를 보세요.

### 4-3. GitHub API 연동과 4가지 상태

`js/projects.js` 는 `projectState.status` 하나로 화면을 결정합니다.

| status | 화면 | 언제 |
| --- | --- | --- |
| `loading` | 스피너 + "로딩 중..." | 요청을 보낸 직후 |
| `success` | "N개 프로젝트" + 언어 필터 버튼 + 카드 목록(이름·설명·언어·★·포크 수·수정일·GitHub 링크) | 저장소가 1개 이상 |
| `empty` | "표시할 프로젝트가 없습니다" | 응답이 빈 배열 |
| `error` | "프로젝트를 불러올 수 없습니다" + 원인 + **[다시 시도]** | 네트워크 끊김, HTTP 오류, **403(시간당 60회 제한)** |

- 성공하면 GitHub 응답(배열) → `map(toProject)` 로 필요한 값만 고른 객체 배열 → `projectState.repos` 에 저장 → `renderProjects()` 가 필터를 거쳐 `map(projectCardTemplate)` 로 카드 HTML 을 만들어 한 번에 넣습니다.
- 403 일 때는 응답 헤더 `x-ratelimit-reset` 을 읽어 "몇 시 몇 분 이후 가능" 까지 알려 줍니다.
- 저장소 설명처럼 남이 쓴 글은 `escapeHTML()` 로 바꾼 뒤 `innerHTML` 에 넣습니다 (XSS 방지).
- **상태 화면 직접 확인하기**: 주소 뒤에 `?state=loading`, `?state=error`, `?state=empty` 를 붙이면 그 화면이 나옵니다.
  에러 화면에서 [다시 시도] 를 누르면 실제 요청을 보내 성공 화면으로 바뀝니다.
  - https://ignim-h.github.io/codyssey-portfolio/?state=loading
  - https://ignim-h.github.io/codyssey-portfolio/?state=error
  - https://ignim-h.github.io/codyssey-portfolio/?state=empty

### 4-4. 보너스

| 보너스 | 구현 |
| --- | --- |
| 프로젝트 필터링 | 응답에 있는 언어로 버튼을 자동 생성 (`new Set` + `map`), 클릭하면 `repos.filter()` 로 해당 언어만 표시 |
| 타이핑 효과 | Hero 에서 명령어 4개를 한 글자씩 쓰고 지우며 반복 (`setTimeout` + 상태 객체) |
| 시스템 다크 모드 감지 | `matchMedia('(prefers-color-scheme: dark)')` — 직접 고른 적이 없으면 OS 설정을 따르고, OS 설정이 바뀌면 즉시 반영 |
| 폼 실제 전송 | 하지 않음. 연습용 폼이라 성공 메시지에 "실제 메일은 보내지 않아요" 를 명시 |

## 5. "이벤트 → 상태 변경 → 화면 업데이트" 흐름

모든 기능을 같은 모양으로 만들었습니다. **상태 객체를 바꾸는 함수(set...)** 가 끝에서 항상 **render...()** 를 부르고,
render 는 상태만 보고 화면을 다시 그립니다. 화면을 직접 고치는 코드는 render 함수 안에만 있습니다.

| # | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 `click` | `themeState.theme = 'dark'` + localStorage 저장 (`setTheme`) | `renderTheme()` → `data-theme` 속성, 아이콘, `aria-pressed` |
| 2 | 페이지 로드 / [다시 시도] `click` | `projectState.status` = loading → success · empty · error (`setProjectState`) | `renderProjects()` → 스피너 / 카드 / 안내 문구 |
| 3 | 폼 `input` · `focusout` · `submit` | `formState.values`, `touched`, `errors`, `submitted` (`setFormState`) | `renderForm()` → 칸별 에러 문구, 테두리 색, 성공 메시지 |
| 4 | 필터 버튼 `click` | `projectState.filter = 'Python'` | `renderProjects()` → 버튼 강조 + `filter()` 된 카드 |
| 5 | 햄버거 `click` | `navState.menuOpen = !menuOpen` | `renderMenu()` → `.active`, `aria-expanded` |
| 6 | `scroll` | `navState.scrolled`, `showTopButton` (값이 바뀔 때만) | `renderScroll()` → `.scrolled`, `.visible` |

예: 다크 모드 (`js/theme.js`)

```js
const setTheme = (theme, { save = true } = {}) => {
  themeState.theme = theme;      // 1) 상태 변경
  if (save) saveTheme(theme);    //    (localStorage 저장)
  renderTheme();                 // 2) 상태 → 화면
};

toggleButton.addEventListener('click', () => {   // 0) 이벤트
  setTheme(themeState.theme === 'dark' ? 'light' : 'dark');
});
```

이 구조는 React 의 `const [theme, setTheme] = useState()` → 다시 렌더링 흐름을 손으로 만든 것과 같습니다.

**상태 객체가 실제로 어떻게 바뀌나** (Projects 예)

| 시점 | `projectState` | `renderProjects()` 가 그리는 것 |
| --- | --- | --- |
| 페이지 로드 직후 | `{ status: 'loading', repos: [], errorMessage: '', filter: '전체' }` | 스피너 + "로딩 중..." |
| 응답 성공 | `{ status: 'success', repos: [N개], filter: '전체' }` | "N개 프로젝트" + 필터 버튼 + 카드 N개 |
| Python 필터 클릭 | `{ status: 'success', repos: [N개], filter: 'Python' }` | Python 버튼 강조 + Python 카드만 |
| 403 (요청 한도) | `{ status: 'error', errorMessage: '… 14:05 이후 다시 시도 …' }` (예) | 안내 문구 + [다시 시도] |

**상태와 렌더를 나눠서 얻은 것 (예측 가능성)**
- 화면은 **상태의 결과**일 뿐이라, 같은 상태면 언제나 같은 화면이 나옵니다. "버튼을 두 번 눌렀더니 이상해졌다" 같은 문제가 생기면 상태 객체만 `console.log` 해 보면 원인이 보입니다.
- 화면을 고치는 코드가 render 함수 한 곳에만 있어서, 디자인을 바꿀 때 이벤트 코드를 건드리지 않습니다.
- `?state=error` 처럼 상태만 바꿔 넣으면 그 화면을 바로 재현할 수 있습니다. 4가지 상태 스크린샷도 이렇게 찍었습니다.

## 6. 설계 기준 (과제 목표에 대한 설명)

### 6-1. 시맨틱 태그를 쓴 이유와 구조 설계 기준
- **의미가 드러나게**: 화면 위치가 아니라 "무슨 내용인가" 로 태그를 골랐습니다. 사이트 전체에 한 번 나오는 머리말·꼬리말은 `header`/`footer`,
  메뉴 묶음은 `nav`, 페이지의 핵심 내용은 `main` 하나, 그 안의 큰 주제마다 `section`, 혼자 떼어 내도 뜻이 통하는 카드(기술 묶음, 프로젝트)는 `article` 입니다.

| 태그 | 이 사이트에서 쓴 곳 | 이 태그를 고른 이유 (다른 태그와 비교) |
| --- | --- | --- |
| `header` | 로고 + 메뉴 + 테마 버튼 | 페이지마다 반복되는 머리말. `div` 와 달리 스크린 리더가 "배너" 랜드마크로 알려 줌 |
| `nav` | 메뉴 링크 묶음 | 페이지 안을 이동하는 링크 목록 → "탐색" 랜드마크로 바로 건너뛸 수 있음. 글 속 링크 하나에는 쓰지 않음 |
| `main` | 6개 섹션 전체를 감쌈 (페이지에 1개) | 본문 바로가기 링크(`#main`)의 목적지. header·footer 를 빼고 "이 페이지의 핵심" 만 담음 |
| `section` | Hero · About · Skills · Projects · Contact | 제목(`h2`)이 있는 큰 주제 단위. 제목이 없는 단순 묶음이면 `div` 를 썼음 |
| `article` | Skills 카드 3개, 프로젝트 카드 | 떼어서 다른 곳에 붙여도 뜻이 통하는 독립 단위 (카드 하나 = 프로젝트 하나) |
| `form` + `label` | Contact | `label for` 로 이름이 연결되어, 글자를 눌러도 입력칸에 포커스가 감 |
| `footer` | 저작권, GitHub 링크 | 페이지의 꼬리말 → "콘텐츠 정보" 랜드마크 |

- **스크린 리더와 검색엔진**: 각 `section` 에 `aria-labelledby` 로 제목을 연결해 "랜드마크" 로 이동할 수 있고, `h1` → `h2` → `h3` 순서를 지켰습니다.
- **접근성 기본기**: 이미지 `alt`, `label for` ↔ `input id`, 본문 바로가기 링크, 아이콘 버튼의 `aria-label`, 에러 문구의 `aria-describedby`.

### 6-2. Flexbox 와 Grid 를 고른 기준
- **Flexbox = 한 줄(1차원) 정렬**: 네비게이션(로고 왼쪽 ↔ 메뉴 오른쪽, `justify-content: space-between`), Hero 버튼 줄, About(사진 + 글), 카드 안의 세로 배치, Footer.
- **Grid = 행과 열(2차원) 배치**: Projects 카드 `repeat(auto-fit, minmax(260px, 1fr))` — 화면 폭에 맞춰 열 개수가 저절로 1 → 2 → 3 개로 바뀌어 미디어 쿼리가 필요 없습니다.
  Skills 는 1 → 2(768px) → 3(1024px) 열로 명시적으로 바꿨습니다.

| 영역 | 사용 | 왜 |
| --- | --- | --- |
| 헤더 (로고 ↔ 메뉴) | Flexbox | 가로 한 줄, `space-between` 으로 양 끝 정렬 |
| 모바일 메뉴 (세로 목록) → 768px 가로 메뉴 | Flexbox (`column` → `row`) | 방향만 바꾸면 되는 1차원 목록 |
| Hero CTA 버튼 2개 | Flexbox + `wrap` | 좁으면 아래로 넘어가는 한 줄 |
| About (사진 + 글) | Flexbox (`column` → 768px `row`) | 두 덩어리를 위아래 ↔ 좌우로 |
| Skills 카드 3개 | Grid (`1fr` → `repeat(2, 1fr)` → `repeat(3, 1fr)`) | 행과 열을 맞춘 카드 판 |
| Projects 카드 | Grid (`repeat(auto-fit, minmax(260px, 1fr))`) | 개수가 API 에 따라 바뀜 → 폭에 맞춰 열 수 자동 |
| 프로젝트 카드 내부 (제목·설명·메타·링크) | Flexbox (`column`) | 위에서 아래로 쌓는 1차원 배치 |
| 카드 메타 줄 (언어·★·포크·날짜) | Flexbox + `wrap` | 좁으면 다음 줄로 넘어가는 짧은 항목들 |
| Contact 폼 · 칸(라벨+입력+에러) | Grid (`gap`) | 세로로 쌓되 칸 사이 간격을 `gap` 한 값으로 통일 |
| Footer | Flexbox (`column` → 768px `row`) | 저작권 ↔ 링크 양 끝 정렬 |

### 6-3. 반응형 (모바일 퍼스트)
기본 CSS 는 휴대폰 화면 기준이고, `@media (min-width: 768px)` 와 `@media (min-width: 1024px)` 에서 **추가만** 합니다.
모바일에서는 메뉴가 숨고 햄버거 버튼이 나타나며, 768px 부터 메뉴가 가로로 펼쳐지고 햄버거가 사라집니다.

**브레이크포인트별 역할**

| 구간 | 기준 기기 | 이 구간에서 바뀌는 것 | 바꾸는 이유 |
| --- | --- | --- | --- |
| 기본 (0 ~ 767px) | 휴대폰 세로 (360~430px) | 한 열 배치, 햄버거 메뉴, Hero 글자 2.25rem | 엄지로 쓰는 좁은 화면: 세로로만 스크롤, 메뉴는 접어서 화면을 넓게 |
| `min-width: 768px` | 태블릿 세로, 작은 노트북 | 메뉴 가로 펼침·햄버거 숨김, About 좌우 배치, Skills 2열, 좌우 여백 2rem, 제목 크기 ↑ | 메뉴 4개가 한 줄에 들어갈 폭이 생기는 지점 |
| `min-width: 1024px` | 노트북·데스크톱 | Skills 3열, 섹션 위아래 여백 6rem, About 사진 260px, Hero 3.75rem | 카드 3개를 나란히 둬도 한 장이 좁지 않은 폭 |

**모바일 퍼스트가 성능에 유리한 이유**

1. **가장 느린 기기가 가장 적은 일을 합니다.**
   - 휴대폰은 기본 규칙만 적용하고, `min-width` 규칙은 조건이 맞지 않아 통째로 건너뜁니다.
   - 반대로 데스크톱부터 짜고 `max-width` 로 덮어쓰면, 휴대폰이 데스크톱 규칙을 먼저 적용한 뒤 다시 되돌리는 규칙까지 계산해야 합니다. 같은 요소의 스타일을 두 번 계산하는 셈입니다.
   - 성능이 가장 약하고 배터리를 아껴야 하는 기기에서 계산이 가장 적어야 합니다.
2. **덮어쓰기 코드가 없어서 CSS 가 작습니다.**
   - 넓은 화면에서 생기는 것(가로 메뉴, 2·3열, 큰 여백)만 "추가" 하므로 미디어 쿼리 안에는 13개 규칙뿐입니다.
   - 데스크톱 퍼스트였다면 "모바일에서 가로 메뉴를 다시 세로로, 3열을 다시 1열로" 같은 되돌리는 규칙이 더 필요합니다.
3. **처음 그리는 화면이 단순합니다.**
   - 휴대폰 첫 화면은 한 열이라 레이아웃 계산이 가볍습니다.
   - 열 수를 계산해야 하는 Grid 다열 배치는 768px 이상에서만 켜집니다.
   - 첫 화면이 빨리 그려지면 사용자가 기다리는 시간(FCP)이 줄어듭니다.
4. **모바일 회선에서 막히는 것이 없습니다.** 모바일 퍼스트와 함께 첫 로드를 가볍게 하려고 이렇게 했습니다.
   - JS 7개를 모두 `defer` 로 불러 HTML 을 그리는 동안 다운로드가 막지 않습니다.
   - 글꼴은 `preconnect` + `display=swap` 으로, 글꼴이 오기 전에도 기본 글꼴로 글자를 먼저 보여 줍니다.
   - 이미지는 1.9KB SVG 하나이고 `width`/`height` 를 적어, 늦게 와도 그 자리가 미리 잡혀 있습니다. 실측한 레이아웃 밀림(CLS)은 0.01 로, 웹 성능 지표에서 "좋음" 으로 보는 0.1 이하입니다.
   - 외부 라이브러리가 없어서 받을 파일 자체가 작습니다.
5. **정직하게 덧붙이면** CSS 파일은 하나라서, 휴대폰도 미디어 쿼리 부분까지 **다운로드는** 합니다. 이득은 받는 양보다 **적용·계산하는 양**에서 납니다. 그래서 다운로드 크기보다 "적용된 규칙 수" 와 "그려지는 시점" 을 아래에서 쟀습니다.

**실측: 배포 사이트를 휴대폰 크기(390px)로 열었을 때** (전체: [docs/mobile-first-check.md](docs/mobile-first-check.md))

<!-- PERF:START -->
측정: 2026. 12. 24. 오후 3:19:09 · 배포 사이트(https://ignim-h.github.io/codyssey-portfolio/)를 Microsoft Edge(headless)로 직접 열어 잼 · 첫 방문(캐시 없음)

| 조건 | 첫 글자가 보인 시점 (FCP) | 가장 큰 요소가 보인 시점 (LCP) | 레이아웃 밀림 (CLS) | 전부 로드 (load) |
| --- | --- | --- | --- | --- |
| 390px · 제한 없음 | 852ms | 852ms | 0.01 | 1077ms |
| 390px · CPU 4배 느리게 + 느린 4G | 1444ms | 1444ms | 0.01 | 3049ms |

| 받은 파일 (전송 크기) | HTML 3.2KB · CSS 4.8KB · JS 9.5KB(7개, 모두 `defer`) · 이미지 1KB(SVG) |
| --- | --- |
| 렌더링을 막는 스크립트 | 0개 |
| 크기(width/height)를 적은 이미지 | 1/1개 → 이미지가 늦게 와도 자리가 미리 잡혀 CLS 0.01 |
| 390px 에서 가로 스크롤 | 없음 (문서 폭 390px / 화면 390px) |

**화면 폭마다 실제로 적용되는 CSS 규칙** (브라우저의 `document.styleSheets` 에서 직접 셈)

| 화면 폭 | 기본 규칙 (모든 기기) | 추가로 적용된 미디어 쿼리 | 조건이 안 맞아 건너뛴 규칙 |
| --- | --- | --- | --- |
| 390px | 103개 | 없음 | `(min-width: 768px)` 8개, `(min-width: 1024px)` 5개 |
| 800px | 103개 | `(min-width: 768px)` 8개 | `(min-width: 1024px)` 5개 |
| 1280px | 103개 | `(min-width: 768px)` 8개, `(min-width: 1024px)` 5개 | 없음 |
<!-- PERF:END -->

### 6-4. DOM 선택과 이벤트 연결
- `querySelector` / `querySelectorAll` 로 요소를 고르고, HTML 에 `onclick` 을 쓰지 않고 모두 `addEventListener` 로 연결했습니다.
- 다룬 이벤트: `click`, `submit`, `scroll`, `input` (+ `focusout`, `keydown`, `change`).
- 내용 변경은 `textContent`(글자만) 와 `innerHTML`(템플릿으로 만든 HTML) 을 구분해서 썼습니다.
- 클래스는 `classList.add` / `remove` / `toggle` 로만 바꾸고, **인라인 스타일(`style="..."`)은 쓰지 않았습니다.**
- 카드 · 필터 · 재시도 버튼처럼 다시 그려지는 요소는 바깥 상자에 이벤트를 한 번만 거는 **이벤트 위임** 을 썼습니다.
- **이렇게 나눠서 얻는 유지보수 이점**
  - HTML 에는 구조만, JS 에는 동작만 있습니다. 그래서 "이 버튼이 무엇을 하지?" 를 찾을 때 JS 파일 하나만 보면 됩니다.
  - 버튼 문구나 배치를 바꿔도 JS 를 고칠 일이 없습니다.
  - 이벤트 위임 덕분에 카드가 몇 번 다시 그려져도 이벤트를 다시 걸 필요가 없고, 걸어 둔 이벤트가 쌓여 두 번 실행되는 버그도 생기지 않습니다.

### 6-5. CSS 변수 재사용
- `:root` 에 색·글꼴·간격·모서리·그림자·전환 시간을 변수 34개로 정의했습니다. 실제 규칙에서 `var(--…)` 로 **182곳**에서 꺼내 씁니다.
- 많이 재사용한 변수:
  - `--transition` 30곳
  - `--space-2` 23곳
  - `--color-primary` 22곳 (버튼, 링크, 포커스 테두리, 필터 강조, 섹션 번호…)
  - `--color-border` 13곳
- **다크 모드가 변수 덕분에 짧습니다.**
  - `[data-theme="dark"]` 블록에서 색·그림자 변수 16개 값만 바꿉니다. 버튼·카드·폼 규칙은 한 줄도 다시 쓰지 않았습니다.
  - 예: `--color-primary` 를 `#0f766e` 에서 `#2dd4bf` 로 바꾸면 22곳이 한 번에 바뀝니다.
- **반응형도 변수로 처리합니다.** 768px·1024px 에서 `--font-size-hero`, `--font-size-h2` 값만 키웁니다. 제목 규칙 자체는 그대로 둡니다.

```css
:root               { --color-primary: #0f766e; --font-size-hero: 2.25rem; }
[data-theme="dark"] { --color-primary: #2dd4bf; }                 /* 색만 교체 */
@media (min-width: 1024px) { :root { --font-size-hero: 3.75rem; } } /* 크기만 교체 */
.button--primary    { background: var(--color-primary); }          /* 규칙은 한 번만 */
```

### 6-6. ES6+ 문법을 쓴 곳
| 문법 | 왜 | 어디서 |
| --- | --- | --- |
| 화살표 함수 | 짧은 콜백, `this` 를 쓰지 않는 함수 | 거의 모든 함수 (`const renderMenu = () => {...}`) |
| 템플릿 리터럴 | 변수를 끼워 HTML 조각 만들기 | `projectCardTemplate`, 상태별 안내 화면 |
| 구조분해 할당 | 필요한 값만 꺼내 이름 붙이기 | `({ name, html_url, stargazers_count }) => ...`, `const { status } = projectState`, `const [firstInvalid] = ...` |
| `map` | GitHub 데이터 → 카드 HTML | ① `data.map(toProject)`: API 응답 객체 배열 → `{ name, description, url, language, stars, … }` 처럼 화면에 필요한 값만 가진 배열 ② `visible.map(projectCardTemplate).join('')`: 그 배열 → `<li><article class="project-card">…</article></li>` 를 이어 붙인 문자열 하나 → `innerHTML` |
| `filter` | 언어별 프로젝트, 에러 있는 칸 찾기 | `repos.filter(({ language }) => language === filter)`: 전체 N개 → 선택한 언어의 카드만 남은 배열 (원본 `repos` 는 그대로라 "전체" 로 돌아가면 다시 N개) |
| `forEach` | 요소 순회 | 폼 칸마다 렌더링, 관찰 대상 등록 |
| 전개 연산자 | 상태를 새 객체로 합치기, 중복 제거 | `{ ...formState, ...changes }`, `[...new Set(languages)]` |

### 6-7. 비동기 처리
```js
const loadProjects = async () => {
  setProjectState({ status: 'loading' });                 // 요청 전: 로딩
  try {
    const data = await requestRepos();                    // fetch + 403/HTTP 오류 검사
    const repos = data.map(toProject);
    setProjectState({ status: repos.length ? 'success' : 'empty', repos });
  } catch (error) {
    setProjectState({ status: 'error', errorMessage: error.message });
  }
};
```
- **성공하면** 응답 배열을 카드용 객체로 바꿔 `status: 'success'` 와 함께 저장합니다. 그러면 `renderProjects()` 가 "N개 프로젝트" 문구, 언어 필터 버튼, 카드 목록을 그립니다. 저장소가 0개면 `empty` 안내 화면을 그립니다.
- **실패하면** `catch` 에서 `status: 'error'` 와 원인을 저장합니다. 그러면 안내 문구와 [다시 시도] 버튼이 그려집니다.

`fetch` 는 404 · 403 같은 응답에도 **실패로 끝나지 않기 때문에** `response.ok` 와 `status` 를 직접 확인해서 `throw` 합니다.
네트워크가 끊기면 `fetch` 가 `TypeError` 를 던지므로 이 경우 "네트워크 연결을 확인해 주세요" 로 안내합니다.

## 7. 스크린샷

### 데스크톱
![데스크톱 전체 화면](docs/screenshots/desktop.png)

### 모바일 (390px)
| 첫 화면 | 햄버거 메뉴 열림 | Projects |
| --- | --- | --- |
| ![모바일 첫 화면](docs/screenshots/mobile.png) | ![모바일 메뉴](docs/screenshots/mobile-menu.png) | ![모바일 프로젝트](docs/screenshots/mobile-projects.png) |

### 다크 모드
![다크 모드 첫 화면](docs/screenshots/dark-hero.png)

<details>
<summary>다크 모드 전체 화면</summary>

![다크 모드 전체](docs/screenshots/dark.png)
</details>

### Projects 상태별 화면
| 로딩 | 에러 + 다시 시도 |
| --- | --- |
| ![로딩 상태](docs/screenshots/state-loading.png) | ![에러 상태](docs/screenshots/state-error.png) |

| 빈 데이터 | 요청 한도 초과(403) |
| --- | --- |
| ![빈 상태](docs/screenshots/state-empty.png) | ![403 상태](docs/screenshots/state-403.png) |

### 문의 폼
| 에러 표시 | 제출 성공 |
| --- | --- |
| ![폼 에러](docs/screenshots/form-error.png) | ![폼 성공](docs/screenshots/form-success.png) |

## 8. Git 작업 흐름

기능 하나를 끝낼 때마다 커밋했고, 보너스 기능은 브랜치에서 만든 뒤 `--no-ff` 로 병합했습니다.

```
main ── 구조 → 마크업 → 반응형 → 다크 모드 → 네비게이션 → 스크롤 애니메이션 → GitHub API ─┬─ (merge) ── 폼 검증 ─┬─ (merge) ── README
                                                                       └ feature/project-filter ┘           └ feature/typing-effect ┘
```

커밋 메시지는 `Feat` / `Style` / `Docs` / `Chore` 머리말로 종류를 구분했습니다. 실제 명령 기록: [docs/git_workflow.log](docs/git_workflow.log)

## 9. 알려진 한계와 다음 단계
- GitHub API 는 인증 없이 시간당 60회까지라, 짧은 시간에 새로고침을 반복하면 403 화면(다시 시도 버튼)이 나옵니다.
- 문의 폼은 검증과 성공 메시지까지만 구현했고 실제 전송은 하지 않습니다. (Formspree 연동은 다음 과제로 남김)
- 다음 미션(React)에서는 여기서 손으로 만든 `state` + `render` 를 `useState` 와 컴포넌트로 바꿔 볼 예정입니다.
