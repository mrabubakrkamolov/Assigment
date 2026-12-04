function ErrorMessage({
  error,
  onRetry,
  title = "Could not reach GitHub.",
}) {
  const status = error?.status;
  const rateLimited = status === 403 || status === 429;

  return (
    <div className="state-box error-box" role="alert">
      <p className="state-kicker">WEB SLING FAILED</p>
      <h2>{title}</h2>
      <p className="state-message">
        {error?.message || "An unknown error interrupted the request."}
      </p>

      {rateLimited ? (
        <p className="state-note">
          GitHub&apos;s public rate limit was hit. Wait a few minutes,
          then try again.
        </p>
      ) : null}

      {onRetry ? (
        <button type="button" className="primary-button" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}

export default ErrorMessage;
