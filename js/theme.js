// =========================================================
// 다크 모드 (DAY / NIGHT) + 야간투시경 전환 연출
// 흐름: 버튼 click → 고글 연출 시작 → (고글이 화면을 가린 순간) theme 상태 변경
//       → <html data-theme> 변경 → CSS 변수가 바뀌며 전체 화면 변경 → 연출 끝
// =========================================================
const THEME_KEY = 'theme';
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const nvg = document.querySelector('#nvg');
const nvgState = document.querySelector('#nvg-state');

// 연출 설정: CSS 애니메이션 시간과 맞춘다
// switchAt = 렌즈가 녹색으로 화면을 덮고 있어서 테마가 바뀌는 순간이 안 보이는 시점
const NVG = {
  dark: { className: 'is-lowering', switchAt: 760, duration: 1800, label: 'PWR ON' },
  light: { className: 'is-raising', switchAt: 620, duration: 1600, label: 'PWR OFF' },
};

// 처음 테마 정하기: 저장된 값 > 시스템 설정(prefers-color-scheme) > 라이트
const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

// 상태
let theme = getInitialTheme();
let isSwitching = false; // 연출이 도는 동안에는 한 번만 처리

// 상태 → 화면
const renderTheme = () => {
  root.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

const applyTheme = (next) => {
  theme = next;                            // 1) 상태 변경
  localStorage.setItem(THEME_KEY, theme);  // 2) 저장 (새로고침 후에도 유지)
  renderTheme();                           // 3) 화면 갱신
};

themeToggle.addEventListener('click', () => {
  if (isSwitching) return;
  const next = theme === 'dark' ? 'light' : 'dark';

  // 움직임을 줄이도록 설정한 사용자에게는 연출 없이 바로 바꾼다
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applyTheme(next);
    return;
  }

  const { className, switchAt, duration, label } = NVG[next];
  isSwitching = true;
  nvgState.textContent = label;
  nvg.classList.add(className);

  setTimeout(() => applyTheme(next), switchAt);
  setTimeout(() => {
    nvg.classList.remove(className);
    isSwitching = false;
  }, duration);
});

renderTheme();
