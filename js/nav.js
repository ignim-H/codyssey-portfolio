/* =====================================================================
   네비게이션
   1) 햄버거 메뉴   : 클릭 → navState.menuOpen → .active 붙이기/떼기
   2) 부드러운 스크롤: 메뉴 클릭 → 기본 이동 막고 → 해당 섹션으로 smooth 이동
   3) 스크롤 상태   : scroll → navState.scrolled / showTopButton → 헤더 배경, 맨 위로 버튼
   ===================================================================== */

const NAV_SCROLLED_AT = 60; // 이 값(px) 이상 내려가면 헤더 배경이 진해진다
const TOP_BUTTON_AT = 300; // 이 값(px) 이상 내려가면 '맨 위로' 버튼이 나타난다

const navState = {
  menuOpen: false,
  scrolled: false,
  showTopButton: false,
};

const header = document.querySelector('.header');
const navMenu = document.querySelector('.nav__menu');
const navToggle = document.querySelector('.nav__toggle');
const scrollTopButton = document.querySelector('.scroll-top');

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- 1. 햄버거 메뉴 ----------
const renderMenu = () => {
  const { menuOpen } = navState;
  navMenu.classList.toggle('active', menuOpen);
  navToggle.classList.toggle('active', menuOpen);
  navToggle.setAttribute('aria-expanded', String(menuOpen));
  navToggle.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const setMenuOpen = (open) => {
  navState.menuOpen = open;
  renderMenu();
};

// ---------- 2. 부드러운 스크롤 ----------
const handleAnchorClick = (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) {
    return;
  }
  const target = document.querySelector(link.getAttribute('href'));
  if (!target) {
    return;
  }
  event.preventDefault(); // 브라우저의 '순간 이동'을 막고
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' }); // 부드럽게 이동
  history.replaceState(null, '', link.getAttribute('href')); // 주소창의 #섹션도 맞춰 준다
  setMenuOpen(false); // 모바일에서 메뉴를 누르면 메뉴는 닫는다
};

// ---------- 3. 스크롤 상태 ----------
const renderScroll = () => {
  header.classList.toggle('scrolled', navState.scrolled);
  scrollTopButton.classList.toggle('visible', navState.showTopButton);
};

const handleScroll = () => {
  const y = window.scrollY;
  const scrolled = y >= NAV_SCROLLED_AT;
  const showTopButton = y >= TOP_BUTTON_AT;

  // 상태가 실제로 바뀐 순간에만 화면을 다시 그린다 (스크롤 이벤트는 아주 자주 일어남)
  if (scrolled !== navState.scrolled || showTopButton !== navState.showTopButton) {
    navState.scrolled = scrolled;
    navState.showTopButton = showTopButton;
    renderScroll();
  }
};

const initNav = () => {
  navToggle.addEventListener('click', () => setMenuOpen(!navState.menuOpen));

  // 페이지 안의 모든 #링크(메뉴, 로고, CTA 버튼)를 한 곳에서 처리 (이벤트 위임)
  document.addEventListener('click', handleAnchorClick);

  // Esc 키로 메뉴 닫기
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navState.menuOpen) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });

  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // 새로고침했을 때 이미 내려가 있는 경우도 반영
};
