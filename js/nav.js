// =========================================================
// 네비게이션: 햄버거 메뉴, 부드러운 스크롤, 스크롤에 따른 헤더/맨위로 버튼
// =========================================================
const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const scrollTopBtn = document.querySelector('#scroll-top');

const NAV_SCROLL_Y = 60;   // 이 값 이상 스크롤하면 헤더 배경 변경
const TOP_BTN_Y = 300;     // 이 값 이상 스크롤하면 맨 위로 버튼 표시

// 햄버거 메뉴 토글
const setMenuOpen = (isOpen) => {
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
  setMenuOpen(navMenu.classList.contains('active'));
});

// 메뉴 링크 클릭: 해당 섹션으로 부드럽게 이동 + 모바일 메뉴 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    target.scrollIntoView({ behavior: 'smooth' });

    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    setMenuOpen(false);
  });
});

// 스크롤 이벤트: 헤더 배경, 맨 위로 버튼
const handleScroll = () => {
  const { scrollY } = window; // 구조분해 할당
  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_Y);
  scrollTopBtn.classList.toggle('show', scrollY >= TOP_BTN_Y);
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
