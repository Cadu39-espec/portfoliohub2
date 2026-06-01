// =============================================
//   PortfolioHUB — Lógica Principal (app.js)
// =============================================

// ⚠️ NUNCA coloque seu token diretamente aqui em produção!
// Use variáveis de ambiente (.env) e um backend intermediário.
const CONFIG = {
  username: localStorage.getItem('gh_username') || '',
  token: '',  // Deixe vazio — lido do localStorage
  perPage: 30,
};

// Cores por linguagem
const LANG_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Shell: '#89e051',
  default: '#7c6af7',
};

function getLangColor(lang) {
  return LANG_COLORS[lang] || LANG_COLORS.default;
}

// ---- Busca repositórios ----
async function fetchRepos(username) {
  const token = localStorage.getItem('gh_token') || CONFIG.token;
  const headers = { 'Accept': 'application/vnd.github+json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const url = `https://api.github.com/users/${username}/repos?per_page=${CONFIG.perPage}&sort=updated`;
  const res = await fetch(url, { headers });

  if (!res.ok) throw new Error(`Erro ${res.status}: usuário não encontrado ou limite atingido.`);
  return res.json();
}

// ---- Renderiza um card de projeto ----
function renderCard(repo) {
  const lang = repo.language || 'N/A';
  const color = getLangColor(lang);
  const desc = repo.description || 'Sem descrição.';
  const stars = repo.stargazers_count;
  const forks = repo.forks_count;
  const visibility = repo.private ? 'privado' : 'público';

  return `
    <div class="project-card" onclick="window.open('${repo.html_url}','_blank')">
      <div class="card-header">
        <span class="card-name">📁 ${repo.name}</span>
        <span class="card-visibility">${visibility}</span>
      </div>
      <p class="card-desc">${desc.slice(0, 100)}${desc.length > 100 ? '…' : ''}</p>
      <div class="card-footer">
        <span class="card-lang">
          <span class="lang-dot" style="background:${color}"></span>
          ${lang}
        </span>
        <span class="card-stats">
          ⭐ ${stars} &nbsp; 🍴 ${forks}
        </span>
      </div>
    </div>
  `;
}

// ---- Carrega e exibe projetos ----
async function loadProjects(username) {
  const grid = document.getElementById('projects-grid');
  const statsEl = document.getElementById('repo-count');
  if (!grid) return;

  grid.innerHTML = `<div class="loading"><div class="spinner"></div>Buscando repositórios de <strong>${username}</strong>...</div>`;

  try {
    const repos = await fetchRepos(username);
    if (statsEl) statsEl.textContent = repos.length;

    if (repos.length === 0) {
      grid.innerHTML = `<p style="color:var(--muted);font-family:var(--font-mono)">Nenhum repositório público encontrado.</p>`;
      return;
    }

    grid.innerHTML = repos.map(renderCard).join('');
  } catch (err) {
    grid.innerHTML = `<div class="loading" style="color:#f87171">⚠️ ${err.message}</div>`;
  }
}

// ---- Formulário de busca ----
function initSearch() {
  const form = document.getElementById('search-form');
  const input = document.getElementById('search-input');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = input.value.trim();
    if (!user) return;
    localStorage.setItem('gh_username', user);
    loadProjects(user);
  });
}

// ---- Inicialização ----
document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  const savedUser = localStorage.getItem('gh_username');
  if (savedUser) loadProjects(savedUser);
});
