function DialogKonfirmasiKurangiStok({
  kartu, onKonfirmasi, onBatal }) {
  return (
    <div className="overlay-dialog">
      <div className="dialog-konfirmasi">
        <h3>Konfirmasi Pengurangan Stok</h3>
        <p>Kartu <strong>{kartu.judul}</strong>
          {' '}selesai. Material berikut akan
          dikurangi dari inventori:</p>

        <table className="tabel-bom">
          <thead><tr>
            <th>Material</th>
            <th>Jumlah</th>
            <th>Satuan</th>
          </tr></thead>
          <tbody>
            {kartu.bom?.map(item => (
              <tr key={item.materialId}>
                <td>{item.nama}</td>
                <td>{item.jumlah}</td>
                <td>{item.satuan}</td>
              </tr>))}
          </tbody>
        </table>

        {kartu.bom?.some(item =>
          item.stokSaatIni < item.jumlah) && (
          <div className="peringatan-stok">
            Stok beberapa material tidak
            mencukupi! Kurangi tetap?
          </div>)}

        <div className="dialog-aksi">
          <button onClick={()=>
            onKonfirmasi(kartu)}
            className="btn-konfirmasi">
            Kurangi Stok</button>
          <button onClick={onBatal}
            className="btn-batal">
            Batal</button>
        </div>
      </div>
    </div>);
}
