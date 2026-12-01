export function LoadingState({ label = "Finding good things for you…" }) {
  return <div className="load-state" role="status"><span className="spinner" /><p>{label}</p></div>;
}

export function ErrorState({ message, onRetry }) {
  return <div className="error-state" role="alert"><span className="empty-icon">!</span><h3>Well, this is unexpected.</h3><p>{message}</p><button className="button button-dark" onClick={onRetry}>Try again</button></div>;
}
