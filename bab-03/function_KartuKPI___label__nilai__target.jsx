function KartuKPI({ label, nilai, target,
                    satuan, status }) {
  const warna = {
    ok: '#22c55e', warning: '#f59e0b',
    bahaya: '#ef4444' };
  const capaian = target > 0
    ? Math.round((nilai / target) * 100) : 0;

  return (
    <div className="kartu-kpi"
      style={{ borderTop:
        `4px solid ${warna[status]}` }}>
      <span className="label-kpi">{label}</span>
      <div className="nilai-kpi">
        <span className="angka">{nilai}</span>
        <span className="satuan">{satuan}</span>
      </div>
      <div className="target-kpi">
        Target: {target}{satuan} ({capaian}%)
      </div>
    </div>
  );
}
