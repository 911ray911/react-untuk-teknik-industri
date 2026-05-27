function PratinjauDampak({ dataBaru, dataLama }) {
  if (!dataLama) return null;

  const perubahan = [];
  if (dataBaru.kode !== dataLama.kode)
    perubahan.push(`Kode: ${dataLama.kode}
      -> ${dataBaru.kode}`);
  if (dataBaru.stok !== dataLama.stok) {
    const selisih = dataBaru.stok
      - dataLama.stok;
    perubahan.push(`Stok: ${dataLama.stok}
      -> ${dataBaru.stok}
      (${selisih>=0?'+':''}${selisih})`);
  }
  if (dataBaru.kategori
    !== dataLama.kategori)
    perubahan.push(`Kategori: ${
      dataLama.kategori} -> ${
      dataBaru.kategori}`);

  if (perubahan.length === 0) return null;

  return (
    <div className="pratinjau-dampak">
      <h4>Pratinjau Perubahan</h4>
      <ul>
        {perubahan.map((p,i) => (
          <li key={i}>{p}</li>))}
      </ul>
      <p className="peringatan">
        Pastikan perubahan ini sudah benar
        sebelum menyimpan</p>
    </div>);
}
