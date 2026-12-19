# GY.PARK · 박경연 포트폴리오

코디세이 미션 1. 외부 라이브러리 없이 **HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오입니다.
경제 · AI · 컴퓨터 · 군대 관심사를 고르게 담은 **밀리터리 작전 화면(HUD) 스타일**입니다.

- 사이트: https://contest-p.github.io/GY-website/
- 저장소: https://github.com/contest-p/GY-website

## 사용 기술
- **HTML**: 시맨틱 태그 (`header`, `nav`, `main`, `section`, `footer`)
- **CSS**: CSS 변수, Flexbox(내비게이션), Grid(프로젝트 카드), 미디어 쿼리(모바일 먼저 → 768px 태블릿 → 1024px 데스크톱), 애니메이션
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

## 작동 원리 (그림으로 보기)
모든 기능은 같은 순서로 움직입니다. **사용자가 무언가 하면(이벤트) → 값이 바뀌고(상태) → 그 값에 맞게 화면이 바뀝니다.**

### 1. 스크롤할 때
```mermaid
sequenceDiagram
    actor 사용자
    participant 브라우저
    participant JS as nav.js · reveal.js
    participant 화면

    사용자->>브라우저: 아래로 스크롤
    브라우저->>JS: scroll 이벤트 (지금 스크롤 위치 전달)
    alt 60px 넘게 내려감
        JS->>화면: 헤더 배경을 진하게
    end
    alt 300px 넘게 내려감
        JS->>화면: 맨 위로(TOP) 버튼 보이기
    end
    브라우저->>JS: 섹션이 20% 보임 (Intersection Observer, threshold 0.2)
    JS->>화면: 섹션이 아래에서 위로 떠오르며 나타남
    사용자->>화면: TOP 버튼 클릭
    화면-->>사용자: 맨 위로 부드럽게 이동
```

### 2. DAY / NIGHT 버튼을 누를 때
```mermaid
sequenceDiagram
    actor 사용자
    participant JS as theme.js
    participant 저장소 as localStorage
    participant 화면

    사용자->>JS: DAY/NIGHT 버튼 클릭
    JS->>화면: 야간투시경 고글이 내려오는(올라가는) 연출 시작
    Note over JS: 렌즈가 화면을 덮은 순간
    JS->>JS: theme 값 변경 (light ↔ dark)
    JS->>저장소: theme 저장
    JS->>화면: html의 data-theme 변경 → CSS 변수 색 전체 교체
    JS->>화면: 연출 끝, 고글 사라짐
    Note over 저장소,화면: 새로고침해도 저장된 테마로 시작<br/>저장된 값이 없으면 컴퓨터의 다크 모드 설정을 따름
```

### 3. 페이지를 열 때 GitHub 프로젝트 불러오기
```mermaid
sequenceDiagram
    actor 사용자
    participant JS as projects.js
    participant API as GitHub API
    participant 화면

    사용자->>JS: 페이지 열기
    JS->>화면: status = 로딩 → "로딩 중..." 표시
    JS->>API: fetch + async/await 로 저장소 목록 요청
    alt 성공 + 저장소 있음
        API-->>JS: 저장소 목록
        JS->>화면: status = 성공 → 프로젝트 카드 표시
    else 성공 + 저장소 없음
        API-->>JS: 빈 목록
        JS->>화면: status = 빈 상태 → "표시할 프로젝트가 없습니다"
    else 실패 (인터넷 끊김, 요청 횟수 초과 403)
        API-->>JS: 에러 (try/catch로 잡음)
        JS->>화면: status = 에러 → 에러 문구 + 다시 시도 버튼
        사용자->>JS: 다시 시도 클릭
        JS->>API: 처음부터 다시 요청
    end
```
요청 주소: `https://api.github.com/users/contest-p/repos`

### 4. 언어 필터를 누를 때
```mermaid
sequenceDiagram
    actor 사용자
    participant JS as projects.js
    participant 화면

    사용자->>JS: 언어 버튼 클릭 (예: CSS)
    JS->>JS: filter 값 = CSS
    JS->>JS: array.filter()로 CSS 저장소만 고르기
    JS->>화면: 고른 카드만 다시 그리기 + 누른 버튼 강조
```

### 5. 문의 폼을 보낼 때
```mermaid
sequenceDiagram
    actor 사용자
    participant JS as form.js
    participant 화면

    사용자->>JS: 보내기 클릭
    JS->>JS: preventDefault (페이지 새로고침 막기)
    JS->>JS: 칸마다 검사 (빈칸인지, 이메일 형식인지)
    alt 틀린 칸이 있음
        JS->>화면: 그 칸 옆에 빨간 에러 문구
    else 모두 맞음
        JS->>화면: 성공 메시지 표시 + 폼 비우기
    end
```

### 6. 해병대 엠블럼을 끌었다 놓을 때
```mermaid
sequenceDiagram
    actor 사용자
    participant JS as buddy.js
    participant 화면

    사용자->>JS: 엠블럼 잡기 (pointerdown)
    loop 마우스를 움직이는 동안 (pointermove)
        JS->>화면: 움직인 거리만큼 엠블럼이 따라옴
    end
    사용자->>JS: 놓기 (pointerup)
    alt 위로 끌었음
        JS->>화면: 낙하산으로 변신
    else 옆이나 아래로 끌었음
        JS->>화면: 장갑차로 변신
    end
    JS->>화면: 1.8초 동안 천천히 제자리로 복귀
    JS->>화면: 다시 엠블럼으로
```

## 직접 만든 재미 요소
- **야간투시경 전환**: DAY/NIGHT 버튼을 누르면 고글이 내려오거나 올라가며 테마가 바뀝니다. 렌즈 속 녹색 화면은 실제 페이지에 필터를 건 것입니다.
- **HUD 좌표**: Hero 위에서 마우스를 움직이면 좌표가 나옵니다. 왼쪽 아래가 (0, 0)입니다.

## 보너스
- 언어별 필터, 타이핑 효과, 시스템 다크 모드 자동 감지
