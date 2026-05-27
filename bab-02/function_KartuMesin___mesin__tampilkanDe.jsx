function KartuMesin({ mesin, tampilkanDetail }) {
  return (
    <div className="kartu-mesin">
      <h3>{mesin.nama}</h3>
      <span className="badge">{mesin.status}</span>

      {tampilkanDetail && (
        <div className="detail">
          <p>Suhu: {mesin.suhu}°C</p>
          <p>Utilisasi: {mesin.utilisasi}%</p>
          <p>Operator: {mesin.operator}</p>
        </div>
      )}
    </div>
  );
}
