// Repo Explorer (vanilla JS) - Week 14 practice challenge
(function () {
  const form = document.getElementById('search-form');
  const input = document.getElementById('gh-username');
  const btn = document.getElementById('search-btn');
  const root = document.getElementById('explorer-root');
  let currentRepos = [];
  let currentFilter = 'All';
  let currentUser = '';

  form.addEventListener('submit', (e) => { e.preventDefault(); runSearch(input.value.trim()); });
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => { input.value = chip.dataset.user; runSearch(chip.dataset.user); });
  });

  async function runSearch(username) {
    const trimmed = (username || '').trim();
    if (!trimmed) return;
    currentUser = trimmed;
    currentFilter = 'All';
    btn.disabled = true;
    btn.textContent = 'Searching…';
    root.innerHTML = '<div class="state-box loading-box" role="status" aria-live="polite">'
      + '<span class="spinner" aria-hidden="true"></span>'
      + '<p>Loading repositories for @' + esc(trimmed) + '…</p></div>';
    try {
      const res = await fetch('https://api.github.com/users/' + encodeURIComponent(trimmed) + '/repos?sort=updated&per_page=10', {
        headers: { 'Accept': 'application/vnd.github+json' }
      });
      if (res.status === 404) {
        renderError(404, 'User "' + trimmed + '" was not found on GitHub.', trimmed);
        return;
      }
      if (!res.ok) {
        renderError(res.status, 'HTTP ' + res.status + ' ' + res.statusText, trimmed);
        return;
      }
      const data = await res.json();
      currentRepos = Array.isArray(data) ? data : [];
      renderResults(trimmed);
    } catch (err) {
      renderError(0, err.message || 'Network error', trimmed);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Search';
    }
  }

  function renderError(status, message, username) {
    const is404 = status === 404;
    const isRate = status === 403 || status === 429;
    root.innerHTML = '<div class="state-box error-box" role="alert">'
      + '<p class="state-kicker">' + (is404 ? 'User not found' : 'Request failed') + '</p>'
      + '<h2>' + (is404 ? 'No GitHub user with that name.' : 'Could not load repositories.') + '</h2>'
      + '<p class="state-msg">' + esc(message) + '</p>'
      + (is404 ? '<p class="state-note">Check the spelling and try again. GitHub usernames are case-insensitive.</p>' : '')
      + (isRate ? '<p class="state-note">GitHub\'s public rate limit was hit. Wait a few minutes, then try again.</p>' : '')
      + '</div>';
  }

  function renderResults(username) {
    if (currentRepos.length === 0) {
      root.innerHTML = '<div class="result-head"><div><p class="kicker">Results</p><h2 class="result-name">@' + esc(username)
        + ' <a href="https://github.com/' + encodeURIComponent(username) + '" target="_blank" rel="noreferrer">View profile ↗</a></h2></div></div>'
        + '<div class="empty-box"><p class="state-kicker">No repositories</p><h2>@' + esc(username) + ' has no public repositories.</h2>'
        + '<p>This user exists, but they haven\'t published any public repos yet.</p></div>';
      return;
    }

    const languages = ['All'].concat(Array.from(new Set(currentRepos.map(r => r.language).filter(Boolean))));
    const shown = currentFilter === 'All' ? currentRepos : currentRepos.filter(r => r.language === currentFilter);

    const filtersHtml = '<div class="filters" role="group" aria-label="Filter by language">'
      + languages.map(lang => {
          const count = lang === 'All' ? currentRepos.length : currentRepos.filter(r => r.language === lang).length;
          const active = currentFilter === lang ? ' active' : '';
          return '<button type="button" class="filter-btn' + active + '" data-lang="' + esc(lang) + '" aria-pressed="' + (currentFilter === lang) + '">'
            + esc(lang) + ' <span class="count">' + count + '</span></button>';
        }).join('')
      + '</div>';

    const cardsHtml = shown.map((repo, index) => {
      const lang = repo.language || 'Other';
      return '<article class="repo-card">'
        + '<div class="repo-top"><span class="repo-index">' + String(index + 1).padStart(2, '0') + '</span>'
        + '<span class="lang ' + langClass(repo.language) + '">' + esc(lang) + '</span></div>'
        + '<h3><a href="' + esc(repo.html_url) + '" target="_blank" rel="noreferrer" class="repo-title">' + esc(repo.name) + '</a></h3>'
        + '<p class="repo-desc">' + esc(repo.description ? repo.description.trim() : '') + (repo.description ? '' : 'No description provided.') + '</p>'
        + '<div class="repo-meta">'
        + '<span><strong>' + repo.stargazers_count + '</strong> stars</span>'
        + '<span><strong>' + repo.forks_count + '</strong> forks</span>'
        + '<span>updated ' + esc(timeAgo(repo.updated_at)) + '</span>'
        + '<span>' + esc(formatDate(repo.updated_at)) + '</span>'
        + '</div>'
        + '<div class="repo-links"><a href="' + esc(repo.html_url) + '" target="_blank" rel="noreferrer">Open on GitHub ↗</a></div>'
        + '</article>';
    }).join('');

    root.innerHTML = '<div class="result-head"><div><p class="kicker">Results</p><h2 class="result-name">@' + esc(username)
      + ' <a href="https://github.com/' + encodeURIComponent(username) + '" target="_blank" rel="noreferrer">View profile ↗</a></h2></div>'
      + filtersHtml + '</div>'
      + '<div class="results-row"><span>Showing <strong>' + shown.length + '</strong> of <strong>' + currentRepos.length + '</strong> recently updated repositories</span><span>sorted by last updated</span></div>'
      + '<div class="repo-grid">' + cardsHtml + '</div>';

    root.querySelectorAll('.filter-btn').forEach((b) => {
      b.addEventListener('click', () => { currentFilter = b.dataset.lang; renderResults(currentUser); });
    });
  }

  function langClass(language) {
    var map = { JavaScript: 'lang-js', CSS: 'lang-css', HTML: 'lang-html', Python: 'lang-py', TypeScript: 'lang-ts' };
    return map[language] || 'lang-other';
  }
  function formatDate(value) {
    if (!value) return '—';
    return new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(value));
  }
  function timeAgo(value) {
    if (!value) return 'unknown';
    var seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
    var units = [['year',31536000],['month',2592000],['week',604800],['day',86400],['hour',3600],['minute',60]];
    for (var i=0;i<units.length;i++){ var amount=Math.floor(seconds/units[i][1]); if(amount>=1) return amount+' '+units[i][0]+(amount===1?'':'s')+' ago'; }
    return 'just now';
  }
  function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
})();