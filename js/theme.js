// =========================================================
// 다크 모드
// 흐름: 버튼 click → theme 상태 변경 → <html data-theme> 변경 → CSS 변수가 바뀌며 전체 화면 변경
// =========================================================
const THEME_KEY = 'theme';
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');

// 처음 테마 정하기: 저장된 값 > 시스템 설정(prefers-color-scheme) > 라이트
const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

// 상태
let theme = getInitialTheme();

// 상태 → 화면
const renderTheme = () => {
  root.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; // 1) 상태 변경
  localStorage.setItem(THEME_KEY, theme);      // 2) 저장 (새로고침 후에도 유지)
  renderTheme();                               // 3) 화면 갱신
});

renderTheme();
