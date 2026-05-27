import { useCallback, useState } from 'react';

function Dashboard() {
  const [filter, setFilter] = useState('semua');

  // Tanpa useCallback: handleFilter baru setiap render
  // React.memo di KartuMesin tidak berguna
  const handleFilter = useCallback((kategori) => {
    setFilter(kategori);
  }, []); // Fungsi stabil, tidak berubah antar render

  return <DaftarMesin onFilter={handleFilter} />;
}
