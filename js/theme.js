/* =====================================================================
   다크 모드
   이벤트(토글 클릭) → 상태 변경(themeState.theme) → 렌더링(<html data-theme>)
   - 선택한 테마는 localStorage 에 저장 → 새로고침해도 유지
   - 저장된 값이 없으면 운영체제 설정(prefers-color-scheme)을 따른다 (보너스)
   ===================================================================== */

const THEME_STORAGE_KEY = 'theme';

// 상태: 지금 화면이 어떤 테마인지 (이 값만 바꾸고, 화면은 renderTheme 이 맞춘다)
const themeState = {
  theme: 'light',
};

// 시크릿 모드 등에서 localStorage 가 막혀 있어도 사이트가 멈추지 않게 try/catch
const readSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // 저장에 실패해도 이번 방문 동안은 테마가 바뀐 상태로 동작한다
  }
};

const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const getInitialTheme = () => {
  const saved = readSavedTheme();
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return systemDarkQuery.matches ? 'dark' : 'light';
};

// 렌더링: 상태 → 화면
const renderTheme = () => {
  const { theme } = themeState;
  const isDark = theme === 'dark';
  const toggleButton = document.querySelector('.theme-toggle');
  const icon = document.querySelector('.theme-toggle__icon');

  document.documentElement.setAttribute('data-theme', theme); // CSS 변수 묶음이 통째로 바뀜
  toggleButton.setAttribute('aria-pressed', String(isDark));
  toggleButton.setAttribute('aria-label', isDark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
  icon.textContent = isDark ? '☀️' : '🌙';
};

// 상태 변경은 항상 이 함수로만 → 저장 + 렌더링을 빠뜨리지 않는다
const setTheme = (theme, { save = true } = {}) => {
  themeState.theme = theme;
  if (save) {
    saveTheme(theme);
  }
  renderTheme();
};

const initTheme = () => {
  setTheme(getInitialTheme(), { save: false });

  document.querySelector('.theme-toggle').addEventListener('click', () => {
    const nextTheme = themeState.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // 사용자가 직접 고른 적이 없을 때만 OS 설정 변경을 따라간다
  systemDarkQuery.addEventListener('change', (event) => {
    if (!readSavedTheme()) {
      setTheme(event.matches ? 'dark' : 'light', { save: false });
    }
  });
};
