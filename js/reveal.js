// =========================================================
// 스크롤 애니메이션 (Intersection Observer)
// 요소가 화면에 20% 이상 보이면 .visible 클래스를 붙인다
// =========================================================
const REVEAL_THRESHOLD = 0.2;

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    observer.unobserve(target); // 한 번 나타나면 더 볼 필요 없음
  });
}, { threshold: REVEAL_THRESHOLD });

// JS가 실행될 때만 숨김 스타일을 켠다 (JS가 없으면 처음부터 다 보인다)
document.documentElement.classList.add('js-reveal');
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
