function PanelWithFallback({ title, error, onRetry, children }) {
  if (error) {
    return (
      <div className="panel panel-error">
        <h3>{title}</h3>
        <p className="error-panel">{error}</p>
        <button onClick={onRetry}>Muat Ulang</button>
      </div>
    );
  }
  return <div className="panel">{children}</div>;
}
