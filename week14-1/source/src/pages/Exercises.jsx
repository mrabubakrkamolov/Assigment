import { useState, useEffect } from "react";

function Answer({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="answer-block">
      <button
        type="button"
        className="ghost-button answer-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? "Hide answer" : "Show answer"}
      </button>
      {open ? <div className="answer-body">{children}</div> : null}
    </div>
  );
}

function CodeBlock({ code }) {
  return (
    <div className="code-panel">
      <p className="panel-kicker">Code</p>
      <pre className="code-block">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* Exercise 1 */
function Ex1Demo() {
  const [out, setOut] = useState("Click a button to call the callback.");
  const runAsync = async () => {
    setOut("async callback returned: " + String((async () => "done")()));
  };
  const runOk = () => {
    const cleanup = () => "abort() called";
    setOut(
      "sync callback returned: " + typeof cleanup + " (a cleanup function)\nReact can call it on unmount: " + cleanup(),
    );
  };
  return (
    <div className="demo-panel">
      <p className="panel-kicker">Try it live</p>
      <p className="demo-label">What does each effect callback return to React?</p>
      <div className="demo-actions">
        <button type="button" className="filter-button" onClick={runAsync}>
          useEffect(async () =&gt; …)
        </button>
        <button type="button" className="filter-button is-active" onClick={runOk}>
          useEffect(() =&gt; … return cleanup)
        </button>
      </div>
      <pre className="demo-output">{out}</pre>
    </div>
  );
}

/* Exercise 2 */
function Ex2Demo() {
  const [postId, setPostId] = useState(1);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError(null);
      setPost(null);
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPost(data);
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [postId, run]);

  return (
    <div className="demo-panel">
      <p className="panel-kicker">Try it live</p>
      <div className="demo-actions">
        <button type="button" className="filter-button is-active" onClick={() => { setPostId(1); setRun((n) => n + 1); }}>
          Remount (post #1)
        </button>
        <button type="button" className="filter-button" onClick={() => { setPostId(9999); setRun((n) => n + 1); }}>
          Try post #9999 (404)
        </button>
      </div>
      <div className="demo-output">
        {loading ? <p className="demo-status">Loading post #{postId}…</p> : null}
        {error ? <p className="demo-error">Error: {error}</p> : null}
        {post ? (
          <div>
            <p className="demo-status">Fetched /posts/{postId}</p>
            <h3 className="demo-post-title">{post.title}</h3>
            <p className="demo-post-body">{post.body}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* Exercise 3 */
function Ex3Demo() {
  const [jsonOut, setJsonOut] = useState("not run yet");
  const [parseOut, setParseOut] = useState("not run yet");
  const [syncOut, setSyncOut] = useState('→ click "Run JSON.parse"');

  const fetchBoth = async () => {
    setJsonOut("loading...");
    setParseOut("loading...");
    try {
      const res1 = await fetch("https://jsonplaceholder.typicode.com/posts/1");
      const data = await res1.json();
      setJsonOut(JSON.stringify(data, null, 2).slice(0, 220) + "…");

      const res2 = await fetch("https://jsonplaceholder.typicode.com/posts/1");
      const text = await res2.text();
      const same = JSON.parse(text);
      setParseOut(JSON.stringify(same, null, 2).slice(0, 220) + "…");
    } catch (e) {
      setJsonOut("Error: " + e.message);
      setParseOut("Error: " + e.message);
    }
  };

  const runSync = () => {
    try {
      const value = JSON.parse('{ "id": 1, "title": "hello" }');
      setSyncOut("→ " + JSON.stringify(value));
    } catch (e) {
      setSyncOut("→ " + e.message);
    }
  };

  return (
    <div className="demo-panel">
      <p className="panel-kicker">Try it live</p>
      <div className="demo-actions">
        <button type="button" className="filter-button is-active" onClick={fetchBoth}>
          Fetch post #1 both ways
        </button>
        <button type="button" className="filter-button" onClick={runSync}>
          Run JSON.parse()
        </button>
      </div>
      <div className="demo-split">
        <div>
          <p className="demo-label">await res.json()</p>
          <pre className="demo-output">{jsonOut}</pre>
        </div>
        <div>
          <p className="demo-label">JSON.parse(await res.text())</p>
          <pre className="demo-output">{parseOut}</pre>
        </div>
      </div>
      <p className="demo-label">JSON.parse(text) is synchronous on a string you already have:</p>
      <pre className="demo-output">{syncOut}</pre>
    </div>
  );
}

/* Exercise 4 */
function Ex4Demo() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const inspect = async (kind) => {
    setLoading(true);
    setResult(null);
    try {
      let url = "https://jsonplaceholder.typicode.com/posts/1";
      if (kind === "404") url = "https://jsonplaceholder.typicode.com/posts/99999";
      if (kind === "html") url = "https://jsonplaceholder.typicode.com/";

      const res = await fetch(url);
      const contentType = res.headers.get("content-type") || "(none)";
      const body = await res.text();
      setResult({
        url,
        status: res.status,
        statusText: res.statusText,
        ok: res.ok,
        contentType,
        isJson: contentType.includes("application/json"),
        preview: body.slice(0, 180) + (body.length > 180 ? "…" : ""),
      });
    } catch (e) {
      setResult({ error: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="demo-panel">
      <p className="panel-kicker">Try it live</p>
      <div className="demo-actions">
        <button type="button" className="filter-button is-active" onClick={() => inspect("json")}>
          JSON post (200)
        </button>
        <button type="button" className="filter-button" onClick={() => inspect("404")}>
          Missing post (404)
        </button>
        <button type="button" className="filter-button" onClick={() => inspect("html")}>
          HTML page (200, not JSON)
        </button>
      </div>
      {loading ? <p className="demo-status">Inspecting response…</p> : null}
      {result && !result.error ? (
        <div className="inspect-grid">
          <div className="inspect-row"><span>status</span><strong>{result.status} {result.statusText}</strong></div>
          <div className="inspect-row"><span>res.ok</span><strong className={result.ok ? "ok-yes" : "ok-no"}>{String(result.ok)}</strong></div>
          <div className="inspect-row"><span>content-type</span><strong>{result.contentType}</strong></div>
          <div className="inspect-row"><span>JSON?</span><strong className={result.isJson ? "ok-yes" : "ok-no"}>{String(result.isJson)}</strong></div>
          <div className="inspect-row inspect-row-full"><span>body preview</span><code>{result.preview}</code></div>
        </div>
      ) : null}
      {result?.error ? <p className="demo-error">Error: {result.error}</p> : null}
    </div>
  );
}

const ex1Code = `// Wrong: the callback returns a Promise, so cleanup is lost
useEffect(async () => {
  const res = await fetch(url);
  setData(await res.json());
}, [url]);

// Right: an inner async function, and a real cleanup
useEffect(() => {
  const controller = new AbortController();
  const load = async () => {
    const res = await fetch(url, { signal: controller.signal });
    setData(await res.json());
  };
  load();
  return () => controller.abort();
}, [url]);`;

const ex2Code = `function PostDetail() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts/1',
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = await res.json();
        setPost(data);
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;
  return <h2>{post.title}</h2>;
}`;

const ex3Code = `// Fetch API: reads the body stream, returns a Promise
const data = await res.json();

// Same result, more steps
const text = await res.text();   // string
const same = JSON.parse(text);   // synchronous

// JSON.parse on a string you already have
JSON.parse('{ "id": 1 }');       // { id: 1 }
JSON.parse('{ id: 1 }');         // SyntaxError`;

const ex4Code = `const res = await fetch('/api/data');
console.log(res.status);                      // e.g. 200, 404, 500
console.log(res.headers.get('content-type')); // e.g. "application/json"
if (!res.ok) throw new Error(\`HTTP error: \${res.status}\`);

const type = res.headers.get('content-type') ?? '';
if (!type.includes('application/json')) {
  throw new Error(\`Expected JSON but got \${type}\`);
}
const data = await res.json();`;

export default function Exercises() {
  return (
    <section className="page-section">
      <div className="section-container">
        <div className="page-head">
          <div>
            <p className="kicker">Week 14 · Practice Exercises</p>
            <h1>Exercises 1–4.</h1>
            <p className="page-head-sub">
              Async effects, fetching on mount, parsing JSON and checking responses.
              Each exercise has the answer, the code and a live demo.
            </p>
          </div>
        </div>

        <div className="exercise-list">
          <article className="exercise-card">
            <p className="exercise-num">Exercise 1</p>
            <h2>Why can&apos;t the useEffect callback be async?</h2>
            <p className="exercise-question">
              Why can&apos;t you mark the <code>useEffect</code> callback itself as{" "}
              <code>async</code>?
            </p>
            <Answer>
              <p>
                An effect callback must return either a <strong>cleanup function</strong> or{" "}
                <code>undefined</code>. An <code>async</code> function always returns a{" "}
                <strong>Promise</strong>, so React would treat that Promise as the cleanup.
                Define an inner <code>async</code> function and call it inside the effect
                instead, then return a real cleanup (for example <code>controller.abort()</code>).
              </p>
            </Answer>
            <CodeBlock code={ex1Code} />
            <Ex1Demo />
          </article>

          <article className="exercise-card">
            <p className="exercise-num">Exercise 2</p>
            <h2>Fetch post #1 on mount</h2>
            <p className="exercise-question">
              Write a component that fetches post #1 from JSONPlaceholder when it mounts,
              and shows the title or an error message.
            </p>
            <Answer>
              <p>
                Use the three-state pattern (<code>loading</code>, <code>error</code>,{" "}
                <code>post</code>) inside <code>useEffect</code>. Check <code>res.ok</code>,
                ignore <code>AbortError</code>, and only clear loading when the request was
                not aborted.
              </p>
            </Answer>
            <CodeBlock code={ex2Code} />
            <Ex2Demo />
          </article>

          <article className="exercise-card">
            <p className="exercise-num">Exercise 3</p>
            <h2>JSON.parse(text) vs response.json()</h2>
            <p className="exercise-question">
              What is the difference between <code>JSON.parse(text)</code> and{" "}
              <code>response.json()</code>?
            </p>
            <Answer>
              <p>
                <code>JSON.parse(text)</code> is <strong>synchronous</strong> — it parses a
                JSON string you already have. <code>response.json()</code> reads the{" "}
                <code>Response</code> body stream and parses it as JSON, returning a{" "}
                <strong>Promise</strong>. It also fails on an empty body (like a{" "}
                <code>204 No Content</code> response).
              </p>
            </Answer>
            <CodeBlock code={ex3Code} />
            <Ex3Demo />
          </article>

          <article className="exercise-card">
            <p className="exercise-num">Exercise 4</p>
            <h2>Check the status code and content-type</h2>
            <p className="exercise-question">
              Your fetch succeeds (HTTP 200) but the data looks wrong. How would you check
              the status code and content-type programmatically?
            </p>
            <Answer>
              <p>
                Inspect <code>res.status</code> / <code>res.ok</code> and read the{" "}
                <code>content-type</code> header before parsing. If the type is not JSON,
                throw a clear error instead of calling <code>res.json()</code> blindly.
              </p>
            </Answer>
            <CodeBlock code={ex4Code} />
            <Ex4Demo />
          </article>
        </div>
      </div>
    </section>
  );
}
