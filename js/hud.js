// =========================================================
// 작전 화면(HUD) 효과
// 1) 시계: 1초마다 현재 시각을 textContent로 바꾼다
// 2) 좌표: Hero 위에서 마우스를 움직이면 X, Y 값을 보여 준다 (왼쪽 아래가 0, 0)
// =========================================================
const clockEl = document.querySelector('#hud-clock');
const coordsEl = document.querySelector('#hud-coords');
const heroEl = document.querySelector('#hero');

const pad = (num, size = 2) => String(Math.max(0, Math.round(num))).padStart(size, '0');

const renderClock = () => {
  const now = new Date();
  clockEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} KST`;
};

// 화면 좌표는 위가 0이고 아래로 갈수록 커진다.
// 지도처럼 "왼쪽 아래가 (0, 0), 위로 갈수록 Y 증가"가 되도록 Hero 영역 기준으로 뒤집는다
heroEl.addEventListener('mousemove', (event) => {
  const { clientX, clientY } = event;
  const { left, bottom } = heroEl.getBoundingClientRect();
  const x = clientX - left;
  const y = bottom - clientY;
  coordsEl.textContent = `X ${pad(x, 4)} · Y ${pad(y, 4)}`;
});

renderClock();
setInterval(renderClock, 1000);
