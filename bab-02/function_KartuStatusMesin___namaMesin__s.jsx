function KartuStatusMesin({ namaMesin, statusAwal }) {
  const [status, setStatus] = useState(statusAwal);

  return (
    <div className="kartu">
      <h3>{namaMesin}</h3>
      <span className={`status-badge ${status}`}>
        {status === 'aktif' ? 'Beroperasi' : 'Berhenti'}
      </span>
    </div>
  );
}

// Penggunaan:
<KartuStatusMesin namaMesin="CNC-01" statusAwal="aktif" />
<KartuStatusMesin namaMesin="CNC-02" statusAwal="berhenti" />
<KartuStatusMesin namaMesin="Bubut-03" statusAwal="aktif" />
