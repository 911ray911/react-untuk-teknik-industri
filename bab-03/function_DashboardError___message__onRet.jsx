function DashboardError({ message, onRetry }) {
  return (
    <div className="error-global">
      <div className="error-icon">⚠</div>
      <h2>Dasbor Tidak Dapat Dimuat</h2>
      <p>{message}</p>
      <p className="error-hint">
        Periksa koneksi jaringan atau hubungi tim TI.
      </p>
      <button onClick={onRetry} className="btn-retry">
        Coba Lagi
      </button>
    </div>
  );
}

// Penggunaan:
function Dashboard() {
  const { data, loading, error, refetch } =
    useAPI('/api/dashboard');

  if (error) {
    return <DashboardError message={error}
             onRetry={refetch} />;
  }

  // ... render normal
}
