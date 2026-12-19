// =========================================================
// Projects: GitHub API 연동
// 흐름: fetch 시작 → status 상태 변경(loading/success/error/empty) → render()가 화면을 다시 그림
// =========================================================
const GITHUB_USERNAME = 'contest-p';
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

const listEl = document.querySelector('#projects-list');
const filtersEl = document.querySelector('#filters');
const footerGithub = document.querySelector('#footer-github');

footerGithub.href = `https://github.com/${GITHUB_USERNAME}`;

// 이 섹션의 상태는 전부 여기에 모아 둔다
const state = {
  status: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  repos: [],
  filter: 'All',
  errorMessage: '',
};

// HTML에 넣기 전에 특수문자를 바꿔 준다 (저장소 설명에 <, > 등이 있어도 안전하게)
const escapeHTML = (text = '') =>
  text.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// 저장소 객체 하나 → 카드 HTML (구조분해 할당 + 템플릿 리터럴)
// map이 두 번째 값으로 넘겨 주는 index로 작전 번호(OP-01, OP-02...)를 만든다
const createCard = ({ name, description, html_url, stargazers_count, language, updated_at }, index) => `
  <article class="card panel">
    <p class="card__top mono">
      <span class="card__op">OP-${String(index + 1).padStart(2, '0')}</span>
      <span>${new Date(updated_at).toLocaleDateString('ko-KR')}</span>
    </p>
    <h3 class="card__title">${escapeHTML(name)}</h3>
    <p class="card__desc">${escapeHTML(description || '설명이 아직 없어요.')}</p>
    <p class="card__meta mono">
      <span>LANG ${escapeHTML(language || 'etc')}</span>
      <span>★ ${stargazers_count}</span>
    </p>
    <a class="card__link mono" href="${html_url}" target="_blank" rel="noopener">OPEN ON GITHUB →</a>
  </article>
`;

// 언어 목록 → 필터 버튼
const renderFilters = () => {
  if (state.status !== 'success') {
    filtersEl.innerHTML = '';
    return;
  }
  const languages = ['All', ...new Set(state.repos.map(({ language }) => language || 'etc'))];
  filtersEl.innerHTML = languages
    .map((lang) => `
      <button type="button" class="filter-btn ${lang === state.filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}">
        ${escapeHTML(lang)}
      </button>`)
    .join('');
};

// 상태 → 화면 (상태가 바뀔 때마다 이 함수 하나만 부르면 된다)
const render = () => {
  renderFilters();

  if (state.status === 'loading') {
    listEl.innerHTML = `
      <div class="status">
        <div class="scan" aria-hidden="true"></div>
        <p class="status__code">SCANNING</p>
        <p class="status__title">로딩 중...</p>
      </div>`;
    return;
  }

  if (state.status === 'error') {
    listEl.innerHTML = `
      <div class="status">
        <p class="status__code">SIGNAL LOST</p>
        <p class="status__title">프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(state.errorMessage)}</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>`;
    return;
  }

  if (state.status === 'empty') {
    listEl.innerHTML = '<div class="status"><p class="status__code">NO TARGET</p><p class="status__title">표시할 프로젝트가 없습니다.</p></div>';
    return;
  }

  // success: filter로 고르고 map으로 카드로 바꾼다
  const visibleRepos = state.repos.filter(({ language }) =>
    state.filter === 'All' || (language || 'etc') === state.filter
  );
  listEl.innerHTML = visibleRepos.map(createCard).join('');
};

const setState = (changes) => {
  Object.assign(state, changes);
  render();
};

const fetchRepos = async () => {
  setState({ status: 'loading', filter: 'All' });

  try {
    const response = await fetch(API_URL);

    if (response.status === 403) {
      throw new Error('요청 한도를 넘었어요. 잠시 후 다시 시도해 주세요.');
    }
    if (!response.ok) {
      throw new Error(`서버 응답 오류 (${response.status})`);
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork); // 포크한 저장소는 제외

    setState(repos.length === 0 ? { status: 'empty', repos: [] } : { status: 'success', repos });
  } catch (error) {
    setState({ status: 'error', errorMessage: error.message });
  }
};

// 이벤트 위임: 나중에 그려지는 버튼도 부모 하나에서 처리
listEl.addEventListener('click', (event) => {
  if (event.target.closest('#retry-btn')) fetchRepos();
});

filtersEl.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  setState({ filter: button.dataset.lang });
});

fetchRepos();
