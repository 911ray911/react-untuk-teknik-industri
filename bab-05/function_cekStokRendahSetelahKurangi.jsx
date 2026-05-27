function cekStokRendahSetelahKurangi(
  hasilPengurangan) {
  return hasilPengurangan
    .filter(r => r.stokBaru
      <= r.stokMinimum)
    .map(r => ({
      id: Date.now() + Math.random(),
      material: r.namaMaterial,
      stok: r.stokBaru,
      stokMinimum: r.stokMinimum,
      satuan: r.satuan,
      level: r.stokBaru === 0
        ? 'danger' : 'warning',
      pesan: r.stokBaru === 0
        ? `${r.namaMaterial} HABIS!`
        : `${r.namaMaterial} di bawah minimum`,
    }));
}
