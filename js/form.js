/* =====================================================================
   Contact 폼 유효성 검사
   이벤트(input / blur / submit) → 상태 변경(formState.values, errors, touched) → 렌더링(에러 문구, 테두리 색)
   - 아직 건드리지 않은 칸은 빨간 글씨를 띄우지 않는다 (touched)
   - 제출하면 모든 칸을 검사하고, 통과하면 성공 메시지를 보여 준다
   ===================================================================== */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELD_NAMES = ['name', 'email', 'message'];
const MESSAGE_MIN_LENGTH = 10;

const contactForm = document.querySelector('#contact-form');
const formSuccess = contactForm.querySelector('.form-success');

const createEmptyFormState = () => ({
  values: { name: '', email: '', message: '' },
  touched: { name: false, email: false, message: false },
  errors: {},
  submitted: false,
  senderName: '',
});

let formState = createEmptyFormState();

// 값 → 에러 문구 객체 (에러가 없는 칸은 키가 없음)
const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) {
    errors.name = '이름을 입력해 주세요.';
  }
  if (!email.trim()) {
    errors.email = '이메일을 입력해 주세요.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = '이메일 형식이 올바르지 않아요. 예: name@example.com';
  }
  if (!message.trim()) {
    errors.message = '메시지를 입력해 주세요.';
  } else if (message.trim().length < MESSAGE_MIN_LENGTH) {
    errors.message = `메시지는 ${MESSAGE_MIN_LENGTH}자 이상 적어 주세요. (지금 ${message.trim().length}자)`;
  }
  return errors;
};

// 렌더링: 상태 → 각 칸 아래 에러 문구, 테두리, 성공 메시지
const renderForm = () => {
  const { touched, errors, submitted, senderName } = formState;

  FIELD_NAMES.forEach((field) => {
    const input = contactForm.querySelector(`#${field}`);
    const errorText = contactForm.querySelector(`#${field}-error`);
    const message = touched[field] ? errors[field] || '' : '';

    errorText.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
    input.classList.toggle('is-valid', touched[field] && !errors[field]);
    input.setAttribute('aria-invalid', String(Boolean(message)));
  });

  formSuccess.classList.toggle('visible', submitted);
  formSuccess.textContent = submitted
    ? `${senderName}님, 입력한 내용이 모두 올바르게 확인됐어요. 연습용 폼이라 실제로 보내지는 않았으니, GitHub 로 연락해 주세요.`
    : '';
};

const setFormState = (changes) => {
  formState = { ...formState, ...changes };
  formState.errors = validate(formState.values);
  renderForm();
};

const initForm = () => {
  // 글자를 칠 때마다 값 저장 + (이미 건드린 칸이면) 바로 다시 검사
  contactForm.addEventListener('input', (event) => {
    const { name, value } = event.target;
    if (!FIELD_NAMES.includes(name)) {
      return;
    }
    setFormState({
      values: { ...formState.values, [name]: value },
      submitted: false,
    });
  });

  // 칸을 떠날 때 '건드린 칸'으로 표시 → 이때부터 에러 문구를 보여 준다
  contactForm.addEventListener('focusout', (event) => {
    const { name } = event.target;
    if (FIELD_NAMES.includes(name) && !formState.touched[name]) {
      setFormState({ touched: { ...formState.touched, [name]: true } });
    }
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // 페이지가 새로고침되며 다른 주소로 이동하는 기본 동작을 막는다

    const touchedAll = { name: true, email: true, message: true };
    const errors = validate(formState.values);
    const [firstInvalid] = FIELD_NAMES.filter((field) => errors[field]);

    if (firstInvalid) {
      setFormState({ touched: touchedAll, submitted: false });
      contactForm.querySelector(`#${firstInvalid}`).focus(); // 첫 번째 틀린 칸으로 이동
      return;
    }

    // 성공: 입력칸과 상태를 처음으로 되돌리고, 보낸 사람 이름만 남겨 성공 메시지를 보여 준다
    contactForm.reset();
    formState = { ...createEmptyFormState(), submitted: true, senderName: formState.values.name.trim() };
    renderForm();
  });
};
