# GY.PARK · 박경연 포트폴리오

코디세이 미션 1. 외부 라이브러리 없이 **HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오입니다.
경제 · AI · 컴퓨터 · 군대 관심사를 고르게 담은 **밀리터리 작전 화면(HUD) 스타일**입니다.

- 사이트: https://contest-p.github.io/GY-website/
- 저장소: https://github.com/contest-p/GY-website

## 사용 기술
- **HTML**: 시맨틱 태그 (`header`, `nav`, `main`, `section`, `footer`)
- **CSS**: CSS 변수, Flexbox(내비게이션), Grid(프로젝트 카드), 미디어 쿼리, 애니메이션
- **JavaScript**: `const`/`let`, 화살표 함수, `fetch` + `async/await`, Intersection Observer
- **폰트**: Google Fonts

## 폴더 구조
```
index.html        화면 뼈대 (Hero, About, Skills, Projects, Contact, Footer)
css/style.css     디자인 전체
js/theme.js       DAY/NIGHT 전환 + 저장
js/nav.js         햄버거 메뉴, 부드러운 스크롤, 헤더 배경, 맨 위로 버튼
js/reveal.js      스크롤하면 섹션이 나타나는 효과
js/typing.js      타이핑 효과
js/hud.js         시계, 마우스 좌표
js/projects.js    GitHub 저장소 불러오기, 언어 필터
js/form.js        문의 폼 검사
js/buddy.js       드래그하는 해병대 엠블럼
images/           엠블럼, 파비콘
```

## 기준값
| 항목 | 값 |
|---|---|
| 맨 위로 버튼이 나타나는 위치 | 스크롤 300px |
| 헤더 배경이 바뀌는 위치 | 스크롤 60px |
| 섹션이 나타나는 기준 (threshold) | 0.2 (20% 보이면) |
| 화면 크기 기준 | 모바일 먼저, 768px 태블릿, 1024px 데스크톱 |

## 핵심 원리: 이벤트 → 상태 → 화면
사용자가 무언가 하면(이벤트) 값이 바뀌고(상태) 그 값에 맞게 화면을 다시 그립니다.

| 기능 | 이벤트 | 상태 | 화면 |
|---|---|---|---|
| 다크 모드 | 버튼 클릭 | `theme` (localStorage에 저장) | `<html data-theme>`가 바뀌어 색 전체 교체 |
| GitHub 프로젝트 | 페이지 열기, 재시도 클릭 | `status`: 로딩 / 성공 / 에러 / 빈 상태 | 상태마다 다른 화면 표시 |
| 언어 필터 | 필터 버튼 클릭 | `filter` | 고른 언어의 카드만 표시 |
| 문의 폼 | 입력, 보내기 | 칸마다 에러 여부 | 칸 옆에 에러 문구, 성공 메시지 |

## GitHub API
- `https://api.github.com/users/contest-p/repos`를 `fetch`로 불러옵니다.
- `try/catch`로 실패를 잡고, 요청 횟수 초과(403)도 에러 화면과 **다시 시도** 버튼으로 보여 줍니다.

## 직접 만든 재미 요소
- **해병대 엠블럼**: 마우스로 잡아서 끌 수 있습니다. 놓을 때 위로 끌었으면 낙하산, 아니면 장갑차로 변해서 천천히 제자리로 돌아옵니다.
- **야간투시경 전환**: DAY/NIGHT 버튼을 누르면 고글이 내려오거나 올라가며 테마가 바뀝니다. 렌즈 속 녹색 화면은 실제 페이지에 필터를 건 것입니다.
- **HUD 좌표**: Hero 위에서 마우스를 움직이면 좌표가 나옵니다. 왼쪽 아래가 (0, 0)입니다.

## 보너스
- 언어별 필터, 타이핑 효과, 시스템 다크 모드 자동 감지
