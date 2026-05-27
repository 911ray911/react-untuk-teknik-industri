function RingkasanInventori({ data }) {
  const totalMaterial = data.length;
  const stokRendah = data.filter(
    m => m.stok <= m.stokMinimum).length;
  const stokNol = data.filter(
    m => m.stok === 0).length;
  const totalNilai = data.reduce(
    (sum,m) => sum+(m.stok*(m.hargaSatuan||0)),0);

  const formatRp = (n) =>
    'Rp '+n.toLocaleString('id-ID');

  return (
    <div className="ringkasan-kartu">
      <div className="kartu-metrik">
        <span className="nilai-metrik">
          {totalMaterial}</span>
        <span>Total Material</span>
      </div>
      <div className="kartu-metrik warning">
        <span className="nilai-metrik">
          {stokRendah}</span>
        <span>Stok Rendah</span>
      </div>
      <div className="kartu-metrik danger">
        <span className="nilai-metrik">
          {stokNol}</span>
        <span>Stok Habis</span>
      </div>
      <div className="kartu-metrik">
        <span className="nilai-metrik">
          {formatRp(totalNilai)}</span>
        <span>Nilai Inventori</span>
      </div>
    </div>);
}
