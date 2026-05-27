function MetrikVSM({ nodes, edges }) {
  const totalCT = nodes
    .filter(n => n.data.label.includes('CT:'))
    .reduce((sum, n) => {
      const match = n.data.label
        .match(/CT:(\d+)m/);
      return match ? sum + parseInt(match[1])
        : sum;
    }, 0);

  const totalWait = edges.reduce((sum, e) => {
    const match = e.label
      ?.match(/([\d.]+)\s*hari/);
    if (!match) return sum;
    const hari = parseFloat(match[1]);
    return sum + hari * 24 * 60;
  }, 0);

  const totalLeadTime = totalCT + totalWait;
  const vaRatio = totalLeadTime > 0
    ? Math.round((totalCT/totalLeadTime)*100)
    : 0;

  return (
    <div className="metrik-vsm">
      <div className="kartu-metrik">
        <span className="nilai">{totalCT}m</span>
        <span>Total Cycle Time</span>
      </div>
      <div className="kartu-metrik">
        <span className="nilai">
          {Math.round(totalWait/60)} jam</span>
        <span>Total Wait Time</span>
      </div>
      <div className="kartu-metrik">
        <span className="nilai">
          {Math.round(totalLeadTime/60)} jam</span>
        <span>Total Lead Time</span>
      </div>
      <div className={`kartu-metrik ${
        vaRatio < 10 ? 'warning' : ''}`}>
        <span className="nilai">{vaRatio}%</span>
        <span>Value-Added Ratio</span>
      </div>
    </div>);
}
