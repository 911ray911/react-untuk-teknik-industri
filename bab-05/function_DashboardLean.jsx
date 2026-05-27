function DashboardLean({
  dataKanban, dataAndon, data5S,
  dataGemba }) {

  const metrik = useMemo(() => {
    const leadTime = dataKanban
      ? dataKanban.selesai?.rataLeadTime || 0
      : 0;

    const cycleTime = dataKanban
      ? dataKanban.selesai?.rataCycleTime || 0
      : 0;

    const wip = dataKanban
      ? (dataKanban.inProgress?.length || 0)
        + (dataKanban.review?.length || 0)
      : 0;

    const downtime = dataAndon?.log
      ? dataAndon.log.filter(
          e=>e.status==='merah').length
      : 0;

    const skor5S = data5S?.riwayat
      ? data5S.riwayat[
          data5S.riwayat.length-1]?.persentase
        || 0
      : 0;

    const temuanTerbuka = dataGemba?.temuan
      ? dataGemba.temuan.filter(
          t=>!t.ditutup).length
      : 0;

    return {
      leadTime, cycleTime, wip,
      downtime, skor5S, temuanTerbuka };
  }, [dataKanban, dataAndon,
      data5S, dataGemba]);

  return (
    <div className="dashboard-lean">
      <h2>Dashboard Lean Manufacturing</h2>

      <div className="grid-metrik-lean">
        <div className="kartu-metrik-lean">
          <span className="nilai-metrik-lean">
            {metrik.leadTime} jam</span>
          <span>Lead Time Rata-rata</span>
          <span className="target-metrik">
            Target: 48 jam</span>
        </div>

        <div className="kartu-metrik-lean">
          <span className="nilai-metrik-lean">
            {metrik.cycleTime} menit</span>
          <span>Cycle Time Rata-rata</span>
          <span className="target-metrik">
            Target: 25 menit</span>
        </div>

        <div className={`kartu-metrik-lean ${
          metrik.wip > 5 ? 'warning' : ''}`}>
          <span className="nilai-metrik-lean">
            {metrik.wip}</span>
          <span>WIP Saat Ini</span>
          <span className="target-metrik">
            Target: <= 5</span>
        </div>

        <div className={`kartu-metrik-lean ${
          metrik.downtime > 3 ? 'danger'
          : metrik.downtime > 0
          ? 'warning' : ''}`}>
          <span className="nilai-metrik-lean">
            {metrik.downtime}</span>
          <span>Kejadian Downtime</span>
          <span className="target-metrik">
            Target: 0</span>
        </div>

        <div className="kartu-metrik-lean">
          <span className="nilai-metrik-lean">
            {metrik.skor5S}%</span>
          <span>Skor 5S Terakhir</span>
          <span className="target-metrik">
            Target: 85%</span>
        </div>

        <div className={`kartu-metrik-lean ${
          metrik.temuanTerbuka > 5
          ? 'warning' : ''}`}>
          <span className="nilai-metrik-lean">
            {metrik.temuanTerbuka}</span>
          <span>Temuan Gemba Terbuka</span>
          <span className="target-metrik">
            Target: 0</span>
        </div>
      </div>
    </div>);
}
