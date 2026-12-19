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

## 작동 원리
모든 기능은 딱 3단계로 움직입니다.

```mermaid
flowchart LR
    A["👆 사용자가 행동<br/>(클릭, 스크롤)"] --> B["🔢 값이 바뀜"] --> C["🖥️ 화면이 바뀜"]
```

### 1. 스크롤
```mermaid
flowchart LR
    A["스크롤을 내림"] --> B{"얼마나 내렸나?"}
    B -- "60px 넘음" --> C["헤더 배경이 진해짐"]
    B -- "300px 넘음" --> D["TOP 버튼이 나타남"]
    A --> E["섹션이 20% 보임<br/>(threshold 0.2)"] --> F["섹션이 스르륵 나타남"]
```

### 2. DAY / NIGHT 버튼
```mermaid
flowchart LR
    A["버튼 클릭"] --> B["고글 연출"] --> C["테마 바뀜<br/>+ 저장"] --> D["화면 색이 바뀜"]
```
저장해 두기 때문에 새로고침해도 고른 테마가 그대로입니다.

### 3. GitHub 프로젝트
```mermaid
flowchart LR
    A["페이지 열림"] --> B["로딩 중..."] --> C{"불러오기 결과"}
    C -- "성공" --> D["프로젝트 카드 표시"]
    C -- "프로젝트 0개" --> E["'프로젝트가 없습니다'"]
    C -- "실패" --> F["에러 문구 +<br/>다시 시도 버튼"]
    F -- "다시 시도" --> B
```

### 4. 언어 필터
```mermaid
flowchart LR
    A["CSS 버튼 클릭"] --> B["CSS만 골라냄"] --> C["CSS 카드만 보임"]
```

### 5. 문의 폼
```mermaid
flowchart LR
    A["보내기 클릭"] --> B{"빈칸이나<br/>틀린 이메일?"}
    B -- "있음" --> C["칸 옆에 빨간 안내"]
    B -- "없음" --> D["전송 완료 메시지"]
```

### 6. 해병대 엠블럼
```mermaid
flowchart LR
    A["잡고 끌기"] --> B["놓기"] --> C{"어느 쪽으로<br/>끌었나?"}
    C -- "위" --> D["🪂 낙하산"]
    C -- "옆, 아래" --> E["🛡️ 장갑차"]
    D --> F["천천히 제자리로"]
    E --> F
```

## 직접 만든 재미 요소
- **야간투시경 전환**: DAY/NIGHT 버튼을 누르면 고글이 내려오거나 올라가며 테마가 바뀝니다. 렌즈 속 녹색 화면은 실제 페이지에 필터를 건 것입니다.
- **HUD 좌표**: Hero 위에서 마우스를 움직이면 좌표가 나옵니다. 왼쪽 아래가 (0, 0)입니다.

## 보너스
- 언어별 필터, 타이핑 효과, 시스템 다크 모드 자동 감지
