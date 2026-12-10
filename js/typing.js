/* =====================================================================
   Hero 타이핑 효과 (보너스)
   문장을 한 글자씩 쓰고 → 잠시 멈추고 → 한 글자씩 지우고 → 다음 문장 (반복)
   상태: typingState.phraseIndex(몇 번째 문장), charCount(몇 글자까지 보이는지), deleting(지우는 중?)
   ===================================================================== */

const TYPING_PHRASES = [
  'docker run -d -p 8080:80 my-web',
  'python main.py  # Mini NPU 시뮬레이터',
  'await fetch("/users/ignim-H/repos")',
  '다음 목표: React 컴포넌트와 상태 관리',
];
const TYPE_DELAY = 70; // 한 글자 쓰는 간격(ms)
const DELETE_DELAY = 35; // 한 글자 지우는 간격(ms)
const HOLD_DELAY = 1600; // 다 쓴 뒤 멈춰 있는 시간(ms)

const typingState = {
  phraseIndex: 0,
  charCount: 0,
  deleting: false,
};

const typedText = document.querySelector('.hero__typed');

const renderTyping = () => {
  const { phraseIndex, charCount } = typingState;
  typedText.textContent = TYPING_PHRASES[phraseIndex].slice(0, charCount);
};

// 한 번 호출될 때마다 상태를 한 칸 움직이고, 다음 호출까지 기다릴 시간을 돌려준다
const stepTyping = () => {
  const { phraseIndex, charCount, deleting } = typingState;
  const phrase = TYPING_PHRASES[phraseIndex];

  if (!deleting && charCount < phrase.length) {
    typingState.charCount = charCount + 1;
    return TYPE_DELAY;
  }
  if (!deleting) {
    typingState.deleting = true; // 다 썼으면 잠시 멈췄다가 지우기 시작
    return HOLD_DELAY;
  }
  if (charCount > 0) {
    typingState.charCount = charCount - 1;
    return DELETE_DELAY;
  }
  typingState.deleting = false; // 다 지웠으면 다음 문장으로
  typingState.phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
  return TYPE_DELAY * 4;
};

const tick = () => {
  const delay = stepTyping();
  renderTyping();
  setTimeout(tick, delay);
};

const initTyping = () => {
  // 움직임 줄이기 설정을 켠 사용자에게는 첫 문장을 그대로 보여 준다
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typingState.charCount = TYPING_PHRASES[0].length;
    renderTyping();
    return;
  }
  tick();
};
