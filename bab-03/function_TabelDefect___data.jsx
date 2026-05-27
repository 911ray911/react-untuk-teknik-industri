function TabelDefect({ data }) {
  const warnaBaris = (status) => {
    if (status === 'bahaya') return '#fecaca';
    if (status === 'warning') return '#fef08a';
    return 'transparent';
  };

  return (
    <div className="panel">
      <h3>Log Defect per Mesin</h3>
      <table className="tabel-defect">
        <thead><tr><th>Mesin</th><th>Total</th>
          <th>Defect</th><th>Rate</th><th>Status</th>
        </tr></thead>
        <tbody>
          {data.map(row => (
            <tr key={row.mesin} style={{
              backgroundColor: warnaBaris(row.status) }}>
              <td>{row.mesin}</td>
              <td>{row.total}</td><td>{row.defect}</td>
              <td>{row.rate}%</td>
              <td><span className={`badge ${row.status}`}>
                {row.status === 'bahaya' ? 'Tindakan'
                  : row.status === 'warning' ? 'Waspada'
                  : 'Normal'}
              </span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
