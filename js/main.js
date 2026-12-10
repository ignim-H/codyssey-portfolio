/* =====================================================================
   시작점: 각 파일에 나눠 둔 기능을 순서대로 켠다.
   (모든 <script> 는 defer → HTML 을 다 읽은 뒤 적힌 순서대로 실행되므로
    여기서는 DOM 요소가 이미 모두 준비되어 있다)
   ===================================================================== */

const initFooterYear = () => {
  document.querySelector('#year').textContent = new Date().getFullYear();
};

initTheme();
initNav();
initReveal();
initProjects();
initForm();
initTyping();
initFooterYear();
