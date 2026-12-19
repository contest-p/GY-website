// =========================================================
// 잡고 놀 수 있는 해병대 독수리 엠블럼
// 흐름: pointerdown(잡기) → pointermove(끌기) → pointerup(놓기) → 변신해서 제자리로 복귀
//  - 위로 끌었다 놓으면: 낙하산을 펴고 내려온다
//  - 옆이나 아래로 끌었다 놓으면: 장갑차로 바뀌어 달려온다
//  - 제자리에 도착하면 다시 엠블럼으로
// 상태: drag 객체 (잡혔는지, 시작 좌표, 이동량 dx, dy)
// 화면: 클래스(.is-grabbed / .is-returning / .mode-chute / .mode-tank / .face-left)
//       + CSS 변수 --dx, --dy, --tilt
// pointer 이벤트 하나로 마우스와 터치를 함께 처리한다
// =========================================================
const buddy = document.querySelector('#buddy');

const MAX_TILT = 25;      // 끌 때 기울어지는 최대 각도
const MIN_DISTANCE = 12;  // 이보다 짧게 움직이면 변신 없이 바로 돌아온다
const MODE_CLASSES = ['mode-chute', 'mode-tank', 'face-left'];

const drag = {
  isGrabbed: false,
  startX: 0,
  startY: 0,
  dx: 0,
  dy: 0,
};

// 상태 → 화면: 위치와 기울기를 CSS 변수로 넘긴다 (실제 이동은 CSS transform이 처리)
const renderPosition = (tilt = 0) => {
  buddy.style.setProperty('--dx', `${drag.dx}px`);
  buddy.style.setProperty('--dy', `${drag.dy}px`);
  buddy.style.setProperty('--tilt', `${tilt}deg`);
};

// 놓은 위치를 보고 어떤 모습으로 돌아갈지 정한다
const chooseMode = ({ dx, dy }) => {
  if (Math.hypot(dx, dy) < MIN_DISTANCE) return [];
  if (dy < 0 && Math.abs(dy) >= Math.abs(dx) * 0.5) return ['mode-chute']; // 위쪽 → 낙하산
  // 장갑차는 돌아가는 방향을 바라본다 (오른쪽에 있으면 왼쪽으로 달려야 하니 뒤집기)
  return dx > 0 ? ['mode-tank', 'face-left'] : ['mode-tank'];
};

const handlePointerDown = (event) => {
  event.preventDefault();
  drag.isGrabbed = true;
  drag.startX = event.clientX;
  drag.startY = event.clientY;
  drag.dx = 0;
  drag.dy = 0;

  buddy.setPointerCapture(event.pointerId); // 커서가 엠블럼 밖으로 나가도 계속 따라오게
  buddy.classList.remove('is-returning', ...MODE_CLASSES);
  buddy.classList.add('is-grabbed');
};

const handlePointerMove = (event) => {
  if (!drag.isGrabbed) return;
  const { clientX, clientY, movementX = 0 } = event;

  drag.dx = clientX - drag.startX;
  drag.dy = clientY - drag.startY;

  // 빠르게 흔들수록 더 기울어진다
  const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, movementX * 1.5));
  renderPosition(tilt);
};

const handlePointerUp = () => {
  if (!drag.isGrabbed) return;
  drag.isGrabbed = false;

  const modes = chooseMode(drag); // 1) 놓은 위치로 변신 모드 결정
  drag.dx = 0;
  drag.dy = 0;

  buddy.classList.remove('is-grabbed');
  buddy.classList.add('is-returning', ...modes); // 2) 변신 + 천천히 움직이는 transition 켜기
  renderPosition(0);                             // 3) 0,0으로 → 제자리로 이동
};

buddy.addEventListener('pointerdown', handlePointerDown);
buddy.addEventListener('pointermove', handlePointerMove);
buddy.addEventListener('pointerup', handlePointerUp);
buddy.addEventListener('pointercancel', handlePointerUp);

// 제자리에 도착하면 변신을 풀고 transition도 끈다
// (안쪽 그림들의 transition 끝 이벤트도 올라오므로, 엠블럼 자신의 transform일 때만 처리)
buddy.addEventListener('transitionend', (event) => {
  if (event.target !== buddy || event.propertyName !== 'transform') return;
  buddy.classList.remove('is-returning', ...MODE_CLASSES);
});
