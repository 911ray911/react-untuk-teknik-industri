function TrenTransaksi({ dataTransaksi }) {
  const hariIni = new Date();
  const tujuhHari = Array.from({length:7},
    (_,i) => {
      const d = new Date(hariIni);
      d.setDate(d.getDate() - (6-i));
      return d.toISOString().split('T')[0];
    });

  const agregat = tujuhHari.map(tgl => {
    const txHariIni = dataTransaksi.filter(
      tx => tx.tanggal.startsWith(tgl));
    const masuk = txHariIni
      .filter(tx=>tx.jenis==='masuk')
      .reduce((s,tx)=>s+tx.jumlah,0);
    const keluar = txHariIni
      .filter(tx=>tx.jenis==='keluar')
      .reduce((s,tx)=>s+tx.jumlah,0);
    return { tgl, masuk, keluar,
      net: masuk - keluar };
  });

  return (
    <div className="tren-transaksi">
      <h3>Tren 7 Hari Terakhir</h3>
      <div className="tren-grid">
        {agregat.map(h => (
          <div key={h.tgl} className="tren-hari">
            <span className="tren-tgl">
              {h.tgl.slice(5)}</span>
            <span className="tren-masuk">
              +{h.masuk}</span>
            <span className="tren-keluar">
              -{h.keluar}</span>
            <span className={h.net>=0
              ?'tren-positif':'tren-negatif'}>
              {h.net>=0?'+':''}{h.net}</span>
          </div>))}
      </div>
    </div>);
}
