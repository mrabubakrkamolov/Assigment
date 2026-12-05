// Exercises 1-4 demos (vanilla JS). Runs on the static page.
(function () {
  // Answer toggles
  document.querySelectorAll('.answer-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const body = btn.parentElement.querySelector('.answer-body');
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.textContent = open ? 'Show answer' : 'Hide answer';
      body.hidden = open;
    });
  });

  // Ex1
  const ex1Out = document.getElementById('ex1-out');
  document.getElementById('ex1-async').addEventListener('click', () => {
    const ret = (async () => 'done')();
    ex1Out.textContent = 'async callback returned: ' + String(ret) + '\n(type is Promise — React cannot call a Promise as cleanup)';
  });
  document.getElementById('ex1-sync').addEventListener('click', () => {
    const cleanup = () => 'abort() called';
    const ret = cleanup;
    ex1Out.textContent = 'sync callback returned: ' + typeof ret + ' (a cleanup function)\nReact can call it on unmount: ' + ret();
  });

  // Ex2
  const ex2Out = document.getElementById('ex2-out');
  async function runEx2(postId) {
    ex2Out.innerHTML = '<p class="demo-status">Loading post #' + postId + '…</p>';
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/' + postId);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      ex2Out.innerHTML = '<p class="demo-status">Fetched /posts/' + postId + '</p>'
        + '<h3 class="demo-post-title">' + escapeHtml(data.title) + '</h3>'
        + '<p class="demo-post-body">' + escapeHtml(data.body) + '</p>';
    } catch (e) {
      ex2Out.innerHTML = '<p class="demo-error">Error: ' + escapeHtml(e.message) + '</p>';
    }
  }
  document.getElementById('ex2-ok').addEventListener('click', () => runEx2(1));
  document.getElementById('ex2-404').addEventListener('click', () => runEx2(9999));

  // Ex3
  const ex3Json = document.getElementById('ex3-json');
  const ex3Text = document.getElementById('ex3-text');
  const ex3Sync = document.getElementById('ex3-sync');
  document.getElementById('ex3-fetch').addEventListener('click', async () => {
    ex3Json.textContent = 'loading...';
    ex3Text.textContent = 'loading...';
    try {
      const r1 = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      const data = await r1.json();
      ex3Json.textContent = JSON.stringify(data, null, 2).slice(0, 260) + '…';

      const r2 = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      const text = await r2.text();
      ex3Text.textContent = JSON.stringify(JSON.parse(text), null, 2).slice(0, 260) + '…';
    } catch (e) {
      ex3Json.textContent = 'Error: ' + e.message;
      ex3Text.textContent = 'Error: ' + e.message;
    }
  });
  document.getElementById('ex3-parse').addEventListener('click', () => {
    try {
      const obj = JSON.parse('{ "id": 1, "title": "hello" }');
      ex3Sync.textContent = '-> ' + JSON.stringify(obj) + '\n(synchronous, returns the object immediately)';
    } catch (e) {
      ex3Sync.textContent = '-> ' + e.message;
    }
  });

  // Ex4
  const ex4Out = document.getElementById('ex4-out');
  async function inspect(kind) {
    ex4Out.innerHTML = '<p class="demo-status">Inspecting response…</p>';
    try {
      let url = 'https://jsonplaceholder.typicode.com/posts/1';
      if (kind === '404') url = 'https://jsonplaceholder.typicode.com/posts/99999';
      if (kind === 'html') url = 'https://jsonplaceholder.typicode.com/';
      const res = await fetch(url);
      const contentType = res.headers.get('content-type') || '(none)';
      const body = await res.text();
      const isJson = contentType.includes('application/json');
      ex4Out.innerHTML = '<div class="inspect-grid">'
        + row('status', res.status + ' ' + res.statusText, '')
        + row('res.ok', String(res.ok), res.ok ? 'ok-yes' : 'ok-no')
        + row('content-type', escapeHtml(contentType), '')
        + row('JSON?', String(isJson), isJson ? 'ok-yes' : 'ok-no')
        + '<div class="inspect-row inspect-row-full"><span>body preview</span><code>' + escapeHtml(body.slice(0, 180)) + (body.length > 180 ? '…' : '') + '</code></div>'
        + '</div>';
    } catch (e) {
      ex4Out.innerHTML = '<p class="demo-error">Error: ' + escapeHtml(e.message) + '</p>';
    }
  }
  function row(label, value, cls) {
    return '<div class="inspect-row"><span>' + label + '</span><strong class="' + cls + '">' + value + '</strong></div>';
  }
  document.getElementById('ex4-json').addEventListener('click', () => inspect('json'));
  document.getElementById('ex4-404').addEventListener('click', () => inspect('404'));
  document.getElementById('ex4-html').addEventListener('click', () => inspect('html'));

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
})();