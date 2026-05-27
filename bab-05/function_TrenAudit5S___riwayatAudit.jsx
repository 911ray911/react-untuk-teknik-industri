function TrenAudit5S({ riwayatAudit }) {
  const tren = riwayatAudit
    .sort((a,b)=>new Date(a.tanggal)
      - new Date(b.tanggal));

  return (
    <div className="tren-audit-5s">
      <h3>Tren Skor 5S</h3>
      <div className="grafik-tren">
        {tren.map((audit, idx) => (
          <div key={idx}
            className="titik-tren"
            style={{left:`${(idx/(tren.length-1
              ||1))*100}%`,
              bottom:`${(audit.persentase)}%`}}>
            <span className="label-titik">
              {audit.persentase}%</span>
          </div>))}
      </div>
      <div className="ringkasan-tren">
        <span>Audit terakhir: {
          tren[tren.length-1]?.persentase}%</span>
        <span>Rata-rata: {Math.round(
          tren.reduce((s,a)=>s+a.persentase,0)
          /tren.length)}%</span>
        {tren.length >= 2 && (
          <span>Trend: {tren[tren.length-1]
            .persentase >= tren[tren.length-2]
            .persentase ? 'Meningkat' : 'Menurun'}
          </span>)}
      </div>
    </div>);
}
