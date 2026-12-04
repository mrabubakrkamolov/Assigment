function Loading({ label = "Switching on the spider-sense…" }) {
  return (
    <div className="state-box loading-box" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export default Loading;
