import { useMemo } from 'react';

function Dashboard({ dataMentah }) {
  const dataOlahan = useMemo(() => {
    // Perhitungan berat: agregasi, filter, sort
    return prosesDataProduksi(dataMentah);
  }, [dataMentah]); // Hanya hitung ulang jika dataMentah berubah

  return <GrafikTrenOEE data={dataOlahan.oee} />;
}
