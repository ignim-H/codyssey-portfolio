/* =====================================================================
   Projects: GitHub API 연동
   이벤트(페이지 열림 / 다시 시도 클릭) → 상태 변경(projectState.status) → 렌더링(카드 or 안내)

   status 는 네 가지 중 하나다.
     'loading' : 요청 중  → 스피너 + "로딩 중..."
     'success' : 받아옴   → 카드 목록
     'error'   : 실패     → "프로젝트를 불러올 수 없습니다" + [다시 시도]
     'empty'   : 0개      → "표시할 프로젝트가 없습니다"
   ===================================================================== */

const GITHUB_USER = 'ignim-H';
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
const ALL_LANGUAGES = '전체';

const projectState = {
  status: 'loading',
  repos: [],
  errorMessage: '',
  filter: ALL_LANGUAGES,
};

const projectList = document.querySelector('#project-list');
const projectFilters = document.querySelector('.projects__filters');

// 상태를 바꾸는 유일한 통로: 바꾸고 → 바로 다시 그린다 (React 의 setState 와 같은 생각)
const setProjectState = (changes) => {
  Object.assign(projectState, changes);
  renderProjects();
};

// 저장소 설명처럼 남이 쓴 글을 innerHTML 에 넣을 때는 <, > 등을 글자로 바꿔 둔다 (XSS 방지)
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const formatDate = (isoText) =>
  new Date(isoText).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

// GitHub 응답(필드 수십 개) → 화면에 필요한 값만 담은 객체로 (구조분해 할당)
const toProject = ({ name, description, html_url, language, stargazers_count, forks_count, updated_at, fork }) => ({
  name,
  description: description || '설명이 아직 없어요.',
  url: html_url,
  language: language || '기타',
  stars: stargazers_count,
  forks: forks_count,
  updatedAt: updated_at,
  isFork: fork,
});

// ---------- 화면 조각(템플릿 리터럴) ----------
const projectCardTemplate = ({ name, description, url, language, stars, forks, updatedAt, isFork }) => `
  <li>
    <article class="project-card">
      <h3 class="project-card__title">
        ${escapeHTML(name)}${isFork ? '<span class="project-card__badge">fork</span>' : ''}
      </h3>
      <p class="project-card__desc">${escapeHTML(description)}</p>
      <ul class="project-card__meta">
        <li class="project-card__lang">${escapeHTML(language)}</li>
        <li>★ ${stars}</li>
        <li>⑂ ${forks}</li>
        <li>업데이트 ${formatDate(updatedAt)}</li>
      </ul>
      <a class="project-card__link" href="${escapeHTML(url)}" target="_blank" rel="noopener">GitHub 에서 보기 →</a>
    </article>
  </li>`;

const stateTemplates = {
  loading: () => `
    <div class="state-box" role="status">
      <div class="spinner" aria-hidden="true"></div>
      <p class="state-box__title">로딩 중...</p>
      <p class="state-box__detail">GitHub 에서 저장소 목록을 가져오고 있어요.</p>
    </div>`,
  error: () => `
    <div class="state-box state-box--error" role="alert">
      <p class="state-box__title">프로젝트를 불러올 수 없습니다</p>
      <p class="state-box__detail">${escapeHTML(projectState.errorMessage)}</p>
      <button class="button button--primary" type="button" data-action="retry">다시 시도</button>
    </div>`,
  empty: () => `
    <div class="state-box">
      <p class="state-box__title">표시할 프로젝트가 없습니다</p>
      <p class="state-box__detail">공개 저장소가 생기면 여기에 자동으로 나타나요.</p>
    </div>`,
};

// ---------- 언어별 필터 (보너스) ----------
const getLanguages = (repos) => [ALL_LANGUAGES, ...new Set(repos.map(({ language }) => language))];

const getVisibleRepos = () => {
  const { repos, filter } = projectState;
  return filter === ALL_LANGUAGES ? repos : repos.filter(({ language }) => language === filter);
};

const renderFilters = () => {
  const { status, repos, filter } = projectState;
  if (status !== 'success') {
    projectFilters.innerHTML = '';
    return;
  }
  projectFilters.innerHTML = getLanguages(repos)
    .map((language) => {
      const isActive = language === filter;
      return `<button class="filter-button${isActive ? ' active' : ''}" type="button"
        data-language="${escapeHTML(language)}" aria-pressed="${isActive}">${escapeHTML(language)}</button>`;
    })
    .join('');
};

// ---------- 렌더링: 상태 → 화면 ----------
const renderProjects = () => {
  const { status } = projectState;
  renderFilters();

  if (status !== 'success') {
    projectList.innerHTML = stateTemplates[status]();
    return;
  }

  const visible = getVisibleRepos();
  projectList.innerHTML = `
    <p class="projects__count">${visible.length}개 프로젝트</p>
    <ul class="project-grid">${visible.map(projectCardTemplate).join('')}</ul>`;
};

// ---------- 데이터 요청 ----------
// 데모용: 주소 뒤에 ?state=loading | error | empty 를 붙이면 그 상태 화면을 바로 볼 수 있다
// (재시도를 누르면 데모가 풀리고 실제 요청을 보낸다)
let demoState = new URLSearchParams(window.location.search).get('state');

const requestRepos = async () => {
  if (demoState === 'loading') {
    return new Promise(() => {}); // 끝나지 않는 요청 → 로딩 화면 유지
  }
  if (demoState === 'error') {
    throw new Error('데모: 일부러 실패시킨 요청입니다. (?state=error)');
  }
  if (demoState === 'empty') {
    return [];
  }

  const response = await fetch(REPOS_URL, { headers: { Accept: 'application/vnd.github+json' } });

  // 인증 없이 호출하면 시간당 60회 제한 → 넘으면 403
  if (response.status === 403) {
    const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
    const when = reset ? ` (${new Date(reset).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })} 이후 가능)` : '';
    throw new Error(`GitHub API 요청 한도(시간당 60회)를 넘었어요. 잠시 후 다시 시도해 주세요${when}.`);
  }
  if (!response.ok) {
    throw new Error(`GitHub 응답 오류 (HTTP ${response.status})`);
  }
  return response.json();
};

const loadProjects = async () => {
  setProjectState({ status: 'loading', errorMessage: '' });
  try {
    const data = await requestRepos();
    const repos = data.map(toProject);
    setProjectState({ status: repos.length > 0 ? 'success' : 'empty', repos });
  } catch (error) {
    const offline = error instanceof TypeError; // fetch 는 네트워크가 끊기면 TypeError 를 던진다
    setProjectState({
      status: 'error',
      errorMessage: offline ? '네트워크 연결을 확인해 주세요.' : error.message,
    });
  }
};

const initProjects = () => {
  // 버튼은 innerHTML 로 매번 새로 만들어지므로, 바깥 상자에 한 번만 이벤트를 건다 (이벤트 위임)
  projectList.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="retry"]')) {
      demoState = null;
      loadProjects();
    }
  });

  projectFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-button');
    if (button) {
      setProjectState({ filter: button.dataset.language });
    }
  });

  loadProjects();
};
