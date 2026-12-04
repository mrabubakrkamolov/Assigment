import { useEffect, useState } from "react";

// Three-state fetch hook: data, loading and error in one place.
// The effect is cleaned up with an AbortController so a fast URL change
// cannot let a stale response overwrite the newest one.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => {
        // fetch resolves on 4xx/5xx: res.ok must be checked by hand.
        if (!res.ok) {
          const failure = new Error(
            `HTTP ${res.status} ${res.statusText}`.trim(),
          );
          failure.status = res.status;
          throw failure;
        }

        // 204 No Content has no body, so res.json() would throw.
        if (res.status === 204) return null;

        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err);
        setLoading(false);
      });

    return () => controller.abort();
  }, [url, reloadKey]);

  const reload = () => setReloadKey((key) => key + 1);

  return { data, loading, error, reload };
}
