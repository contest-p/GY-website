# GY.PARK · 박경연 포트폴리오 (Codyssey 미션 1)

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오입니다.
경제 · AI · 컴퓨터 · 군대 네 관심사를 같은 비중으로 담은 **밀리터리 모션그래픽(작전 화면) 스타일**입니다. 레이더, 흐르는 정보 띠, 그려지는 그래프, 실시간 시계와 좌표를 순수 CSS/JS로 만들었고,
Hero 섹션에는 마우스(또는 손가락)로 잡아서 끌 수 있는 **대한민국 해병대 독수리 엠블럼**이 떠다닙니다. (해병대 출신이라서!)

- 배포 URL: https://contest-p.github.io/GY-website/ (배포 후 확인)
- 저장소: https://github.com/contest-p/GY-website

## 사용 기술
- HTML5 시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`
- CSS3: CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox, Grid(`auto-fit` + `minmax`), 미디어 쿼리, transition / keyframes
- JavaScript(ES6+): `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`, `fetch` + `async/await`, Intersection Observer, Pointer Events
- 웹 폰트: Google Fonts (Rajdhani, JetBrains Mono, Noto Sans KR)

## 폴더 구조
```
index.html
css/style.css
js/
  theme.js     다크 모드 (+ localStorage, prefers-color-scheme)
  nav.js       햄버거 메뉴, 부드러운 스크롤, 헤더 배경, 맨 위로 버튼
  reveal.js    스크롤 애니메이션
  typing.js    타이핑 효과
  hud.js       작전 화면 시계, 마우스 좌표 표시
  projects.js  GitHub API, 로딩/성공/에러/빈 상태, 언어 필터
  form.js      문의 폼 유효성 검사
  buddy.js     드래그 엠블럼
images/
```

## 기준값
| 항목 | 값 |
|---|---|
| 맨 위로 버튼이 나타나는 스크롤 위치 | 300px |
| 내비게이션 배경이 바뀌는 스크롤 위치 | 60px |
| Intersection Observer threshold | 0.2 |
| 브레이크포인트 | 768px(태블릿), 1024px(데스크톱), 모바일 퍼스트 |

## "이벤트 → 상태 → 화면" 흐름
1. **다크 모드**: 토글 click → `theme` 변경 + localStorage 저장 → `<html data-theme>` 변경 → CSS 변수 교체로 전체 색 변경
2. **GitHub 프로젝트**: 페이지 로드/재시도 click → `state.status`가 loading → success/error/empty → `render()`가 Projects 영역을 다시 그림
3. **폼 검증**: input/submit → 필드별 에러 메시지 계산 → 에러 문구와 빨간 테두리 표시/숨김
4. **언어 필터**: 필터 버튼 click → `state.filter` 변경 → `filter()`로 고른 카드만 렌더링
5. **해병대 엠블럼**: pointerdown/move/up → `dx, dy`, 잡힘 여부, 변신 모드 변경 → CSS 변수와 클래스로 위치, 낙하산/장갑차 변신, 복귀 애니메이션 변경

## 해병대 엠블럼 드래그 동작 원리
- 평소에는 CSS `@keyframes float`로 둥실둥실 떠 있습니다.
- `pointerdown`에서 잡은 위치를 기억하고 `setPointerCapture`로 커서를 붙잡습니다.
- `pointermove`마다 이동량(dx, dy)을 계산해 CSS 변수 `--dx`, `--dy`로 넘기면 `transform: translate()`가 따라 움직입니다.
- `pointerup`에서 놓은 위치를 보고 변신 모드를 정합니다. 위로 끌었으면 낙하산(`.mode-chute`), 옆이나 아래면 장갑차(`.mode-tank`, 돌아가는 방향을 바라봄).
- `is-returning` 클래스(1.8초 transition)를 켠 뒤 dx, dy를 0으로 돌리면 천천히 제자리로 돌아오고, `transitionend`에서 변신을 풀어 다시 엠블럼이 됩니다.
- HTML에 `style="..."`은 쓰지 않았습니다. 드래그 위치처럼 계속 바뀌는 값만 JS에서 CSS 변수로 넘깁니다.

## DAY / NIGHT 야간투시경 전환
- 테마 버튼을 누르면 바로 바뀌지 않고 야간투시경(NVG) 연출이 먼저 재생됩니다. (theme.js + style.css 15번 구역)
- NIGHT: 고글 본체가 헬멧 쪽에서 내려옴 → 눈에 닿으며 주변이 어두워짐 → 튜브가 켜지며 녹색으로 번쩍 → 렌즈 속으로 들어가며 밤 화면이 열림
- DAY: 시야가 렌즈 두 개로 좁아짐 → 튜브가 꺼짐 → 눈에서 떼며 주변이 밝아짐 → 고글 본체만 위로 젖혀 올라감 → 햇빛에 눈부심
- 세 겹으로 나눠 만들었습니다. 고글 본체(SVG 그림, 이것만 움직임) / 주변 어둠(제자리에서 진해지고 옅어지기만 함) / 렌즈(녹색 화면)
- 렌즈 속 녹색 화면은 그림이 아니라 실제 페이지에 `backdrop-filter`를 건 것입니다.
- 흐름: click → 연출 클래스 추가 → (렌즈가 화면을 덮은 순간) theme 상태 변경 + localStorage 저장 → data-theme 변경 → 연출 클래스 제거
- `prefers-reduced-motion`(움직임 줄이기) 설정 사용자에게는 연출 없이 바로 바뀝니다.

## HUD 좌표
- Hero 위에서 마우스를 움직이면 좌표가 표시됩니다. 지도처럼 Hero의 왼쪽 아래가 (0, 0)이고 위로 갈수록 Y가 커집니다.

## 보너스
- 언어별 필터, 타이핑 효과, 시스템 다크 모드 감지(`prefers-color-scheme`)

## 스크린샷
(데스크톱 / 모바일 / 다크 모드 스크린샷을 `images/`에 넣고 여기에 연결)
