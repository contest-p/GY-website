// =========================================================
// Contact 폼 유효성 검사
// 흐름: input/submit 이벤트 → 각 필드의 유효성 상태 계산 → 에러 메시지 표시/숨김
// =========================================================
const form = document.querySelector('#contact-form');
const successEl = document.querySelector('#form-success');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필드별 검사 규칙: 값 → 에러 메시지 (문제없으면 빈 문자열)
const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 올바르지 않아요. 예: you@example.com';
    return '';
  },
  message: (value) => (value ? '' : '메시지를 입력해 주세요.'),
};

// 한 필드 검사 → 화면 반영. 통과하면 true
const validateField = (input) => {
  const { name, value } = input;
  const message = validators[name](value.trim());
  const errorEl = document.querySelector(`#${name}-error`);

  errorEl.textContent = message;
  input.classList.toggle('invalid', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
};

const fields = Object.keys(validators).map((name) => form.elements[name]);

// 입력할 때마다: 이미 에러가 떠 있는 칸은 바로바로 다시 검사
fields.forEach((input) => {
  input.addEventListener('input', () => {
    successEl.textContent = '';
    if (input.classList.contains('invalid')) validateField(input);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침(기본 제출) 막기

  const results = fields.map(validateField);
  const isValid = results.every(Boolean);

  if (!isValid) {
    successEl.textContent = '';
    fields.find((input) => input.classList.contains('invalid')).focus();
    return;
  }

  const name = form.elements.name.value.trim();
  successEl.textContent = `전송 완료. ${name}님, 메시지 잘 받았어요. 새해 복 많이 받으세요!`;
  form.reset();
});
