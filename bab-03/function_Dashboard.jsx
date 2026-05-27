function Dashboard() {
  const { data, loading, error, refetch } =
    useAPI('/api/dashboard');

  if (loading && !data) {
    return <SkeletonDashboard />;
  }

  // Jika ada data lama dan sedang refresh, tetap tampilkan
  // data lama (tidak menampilkan loading lagi)
  // ... render dashboard normal
}
