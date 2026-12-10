/* =====================================================================
   스크롤 애니메이션 (Intersection Observer)
   요소가 화면에 20% 이상 보이면(threshold 0.2) .is-visible 을 붙여 서서히 나타나게 한다.
   scroll 이벤트로 위치를 매번 계산하지 않고, 브라우저가 "보이기 시작했다"고 알려 준다.
   ===================================================================== */

const REVEAL_THRESHOLD = 0.2;

const initReveal = () => {
  const targets = document.querySelectorAll('.reveal');

  // 아주 오래된 브라우저라면 애니메이션 없이 그냥 보여 준다
  if (!('IntersectionObserver' in window)) {
    return;
  }

  document.documentElement.classList.add('reveal-ready'); // 이때부터 CSS 가 .reveal 을 숨김

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) {
          target.classList.add('is-visible');
          observer.unobserve(target); // 한 번 나타나면 더 볼 필요 없음
        }
      });
    },
    { threshold: REVEAL_THRESHOLD },
  );

  targets.forEach((target) => observer.observe(target));
};
