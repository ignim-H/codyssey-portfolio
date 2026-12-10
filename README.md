# ignim 포트폴리오 — 나를 소개하는 웹페이지

외부 라이브러리 없이 **순수 HTML · CSS · JavaScript** 만으로 만든 반응형 포트폴리오 사이트입니다.
GitHub API 로 제 공개 저장소를 실시간으로 불러오고, 다크 모드 · 햄버거 메뉴 · 스크롤 애니메이션 · 폼 검증이
모두 **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름으로 동작합니다.

- **배포 URL**: https://ignim-h.github.io/codyssey-portfolio/
- **저장소**: https://github.com/ignim-H/codyssey-portfolio
- 코디세이 AI/SW 기초 · 웹 기초와 프론트엔드 미션 1-1

![데스크톱 첫 화면](docs/screenshots/desktop-hero.png)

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

### 4-3. GitHub API 연동과 4가지 상태

`js/projects.js` 는 `projectState.status` 하나로 화면을 결정합니다.

| status | 화면 | 언제 |
| --- | --- | --- |
| `loading` | 스피너 + "로딩 중..." | 요청을 보낸 직후 |
| `success` | 카드 목록 + 언어 필터 + 개수 | 저장소가 1개 이상 |
| `empty` | "표시할 프로젝트가 없습니다" | 응답이 빈 배열 |
| `error` | "프로젝트를 불러올 수 없습니다" + 원인 + **[다시 시도]** | 네트워크 끊김, HTTP 오류, **403(시간당 60회 제한)** |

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

## 6. 설계 기준 (과제 목표에 대한 설명)

### 6-1. 시맨틱 태그를 쓴 이유와 구조 설계 기준
- **의미가 드러나게**: 화면 위치가 아니라 "무슨 내용인가" 로 태그를 골랐습니다. 사이트 전체에 한 번 나오는 머리말·꼬리말은 `header`/`footer`,
  메뉴 묶음은 `nav`, 페이지의 핵심 내용은 `main` 하나, 그 안의 큰 주제마다 `section`, 혼자 떼어 내도 뜻이 통하는 카드(기술 묶음, 프로젝트)는 `article` 입니다.
- **스크린 리더와 검색엔진**: 각 `section` 에 `aria-labelledby` 로 제목을 연결해 "랜드마크" 로 이동할 수 있고, `h1` → `h2` → `h3` 순서를 지켰습니다.
- **접근성 기본기**: 이미지 `alt`, `label for` ↔ `input id`, 본문 바로가기 링크, 아이콘 버튼의 `aria-label`, 에러 문구의 `aria-describedby`.

### 6-2. Flexbox 와 Grid 를 고른 기준
- **Flexbox = 한 줄(1차원) 정렬**: 네비게이션(로고 왼쪽 ↔ 메뉴 오른쪽, `justify-content: space-between`), Hero 버튼 줄, About(사진 + 글), 카드 안의 세로 배치, Footer.
- **Grid = 행과 열(2차원) 배치**: Projects 카드 `repeat(auto-fit, minmax(260px, 1fr))` — 화면 폭에 맞춰 열 개수가 저절로 1 → 2 → 3 개로 바뀌어 미디어 쿼리가 필요 없습니다.
  Skills 는 1 → 2(768px) → 3(1024px) 열로 명시적으로 바꿨습니다.

### 6-3. 반응형 (모바일 퍼스트)
기본 CSS 는 휴대폰 화면 기준이고, `@media (min-width: 768px)` 와 `@media (min-width: 1024px)` 에서 **추가만** 합니다.
모바일에서는 메뉴가 숨고 햄버거 버튼이 나타나며, 768px 부터 메뉴가 가로로 펼쳐지고 햄버거가 사라집니다.

### 6-4. DOM 선택과 이벤트 연결
- `querySelector` / `querySelectorAll` 로 요소를 고르고, HTML 에 `onclick` 을 쓰지 않고 모두 `addEventListener` 로 연결했습니다.
- 다룬 이벤트: `click`, `submit`, `scroll`, `input` (+ `focusout`, `keydown`, `change`).
- 내용 변경은 `textContent`(글자만) 와 `innerHTML`(템플릿으로 만든 HTML) 을 구분해서 썼습니다.
- 클래스는 `classList.add` / `remove` / `toggle` 로만 바꾸고, **인라인 스타일(`style="..."`)은 쓰지 않았습니다.**
- 카드 · 필터 · 재시도 버튼처럼 다시 그려지는 요소는 바깥 상자에 이벤트를 한 번만 거는 **이벤트 위임** 을 썼습니다.

### 6-5. ES6+ 문법을 쓴 곳
| 문법 | 왜 | 어디서 |
| --- | --- | --- |
| 화살표 함수 | 짧은 콜백, `this` 를 쓰지 않는 함수 | 거의 모든 함수 (`const renderMenu = () => {...}`) |
| 템플릿 리터럴 | 변수를 끼워 HTML 조각 만들기 | `projectCardTemplate`, 상태별 안내 화면 |
| 구조분해 할당 | 필요한 값만 꺼내 이름 붙이기 | `({ name, html_url, stargazers_count }) => ...`, `const { status } = projectState`, `const [firstInvalid] = ...` |
| `map` | GitHub 데이터 → 카드 HTML | `repos.map(projectCardTemplate).join('')` |
| `filter` | 언어별 프로젝트, 에러 있는 칸 찾기 | `repos.filter(({ language }) => language === filter)` |
| `forEach` | 요소 순회 | 폼 칸마다 렌더링, 관찰 대상 등록 |
| 전개 연산자 | 상태를 새 객체로 합치기, 중복 제거 | `{ ...formState, ...changes }`, `[...new Set(languages)]` |

### 6-6. 비동기 처리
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
