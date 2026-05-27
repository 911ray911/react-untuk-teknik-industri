function StatistikDowntime({ log }) {
  const [rentangWaktu, setRentangWaktu]
    = useState('hari');

  const statistik = useMemo(() => {
    const sekarang = Date.now();
    const filterWaktu = rentangWaktu === 'hari'
      ? 86400000 : 604800000;

    const perMesin = {};
    log.filter(e => e.waktuMs > sekarang
      - filterWaktu).forEach(entry => {
      if (!perMesin[entry.mesin])
        perMesin[entry.mesin] = {
          total:0, merah:0, kuning:0 };
      perMesin[entry.mesin].total += 1;
      if (entry.status === 'merah')
        perMesin[entry.mesin].merah += 1;
      if (entry.status === 'kuning')
        perMesin[entry.mesin].kuning += 1;
    });

    return Object.entries(perMesin)
      .map(([mesin, data]) => ({
        mesin,
        perubahan: data.total,
        persenMerah: Math.round(
          (data.merah/data.total)*100),
      })).sort((a,b)=>
        b.persenMerah - a.persenMerah);
  }, [log, rentangWaktu]);

  return (
    <div className="statistik-downtime">
      <h3>Analisis Status Mesin</h3>
      <select value={rentangWaktu}
        onChange={e=>
          setRentangWaktu(e.target.value)}>
        <option value="hari">24 Jam</option>
        <option value="minggu">7 Hari</option>
      </select>
      {statistik.map(s => (
        <div key={s.mesin}
          className="baris-statistik">
          <span>{s.mesin}</span>
          <div className="bar-kondisi">
            <div className="isi-merah"
              style={{width:`${s.persenMerah}%`}}>
              {s.persenMerah > 10
                && `${s.persenMerah}%`}</div>
          </div>
          <span>{s.perubahan}x perubahan</span>
        </div>))}
    </div>);
}
