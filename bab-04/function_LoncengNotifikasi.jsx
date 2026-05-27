function LoncengNotifikasi() {
  const { notifikasi, hapusNotif, jumlah }
    = useNotifikasiStok();
  const [terbuka, setTerbuka] = useState(false);

  return (
    <div className="lonceng-container">
      <button onClick={()=>setTerbuka(!terbuka)}
        className="btn-lonceng">
        <span>🔔</span>
        {jumlah > 0 && <span className="badge">
          {jumlah}</span>}
      </button>
      {terbuka && (
        <div className="dropdown-notifikasi">
          <h4>Peringatan Stok</h4>
          {notifikasi.length === 0
            ? <p>Semua stok aman</p>
            : notifikasi.map(n=>(
              <div key={n.id}
                className={`item-notif ${n.level}`}>
                <strong>{n.material}</strong>
                <span>Stok: {n.stok} {n.satuan}
                  (min: {n.stokMinimum})</span>
                <button onClick={()=>
                  hapusNotif(n.id)}>✕</button>
              </div>))}
        </div>)}
    </div>);
}
