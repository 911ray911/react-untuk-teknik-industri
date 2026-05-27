function DaftarMesin({ dataMesin, onPilihMesin }) {
  return (
    <ul className="daftar-mesin">
      {dataMesin.map((mesin) => (
        <li
          key={mesin.id}
          className="item-mesin"
          onClick={() => onPilihMesin(mesin.id)}
        >
          <span className="nama">{mesin.nama}</span>
          <span className={`status ${mesin.status}`}>
            {mesin.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
