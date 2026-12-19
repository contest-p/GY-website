// =========================================================
// 타이핑 효과 (보너스): 문장을 한 글자씩 썼다 지웠다 반복
// =========================================================
const typingEl = document.querySelector('#typing-text');
const phrases = ['AI 정복.', '경제학 × 코드.', '군용 서비스도 만들어 보고 싶습니다.'];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeLoop = () => {
  const current = phrases[phraseIndex];
  charIndex += isDeleting ? -1 : 1;
  typingEl.textContent = current.slice(0, charIndex);

  let delay = isDeleting ? 40 : 90;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;         // 다 쓰면 잠깐 멈춤
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(typeLoop, delay);
};

typeLoop();
