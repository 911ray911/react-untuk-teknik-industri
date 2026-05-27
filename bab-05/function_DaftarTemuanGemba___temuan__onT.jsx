function DaftarTemuanGemba({ temuan, onTindakLanjut,
                             onTutup }) {
  const [filter, setFilter] = useState('semua');
  const [urut, setUrut] = useState('terbaru');

  const difilter = temuan
    .filter(t => filter === 'semua'
      || t.prioritas === filter)
    .sort((a,b) => {
      if (urut === 'terbaru')
        return new Date(b.timestamp)
          - new Date(a.timestamp);
      if (urut === 'prioritas') {
        const bobot = {kritis:4,tinggi:3,
          sedang:2,rendah:1};
        return bobot[b.prioritas]
          - bobot[a.prioritas];
      }
      return 0;
    });

  return (
    <div className="daftar-temuan">
      <h3>Temuan Gemba Walk</h3>
      <div className="toolbar-temuan">
        <select value={filter}
          onChange={e=>setFilter(e.target.value)}>
          <option value="semua">Semua</option>
          <option value="kritis">Kritis</option>
          <option value="tinggi">Tinggi</option>
          <option value="sedang">Sedang</option>
          <option value="rendah">Rendah</option>
        </select>
        <select value={urut}
          onChange={e=>setUrut(e.target.value)}>
          <option value="terbaru">Terbaru</option>
          <option value="prioritas">Prioritas</option>
        </select>
      </div>

      {difilter.map(t => (
        <div key={t.id}
          className={`kartu-temuan prioritas-${
            t.prioritas}`}>
          <div className="temuan-header">
            <span className="temuan-area">
              {t.area}</span>
            <span className="temuan-kategori">
              {t.kategori}</span>
            <span className="temuan-prioritas">
              {t.prioritas}</span>
          </div>
          <p className="temuan-deskripsi">
            {t.temuan}</p>
          <div className="temuan-footer">
            <span>{new Date(t.timestamp)
              .toLocaleString('id-ID')}</span>
            {t.lokasi && (
              <a href={`https://maps.google.com/`
                +`?q=${t.lokasi.lat},${
                  t.lokasi.lng}`}
                target="_blank">
                Lihat lokasi</a>)}
          </div>
          <div className="temuan-aksi">
            <button onClick={()=>
              onTindakLanjut(t.id)}>
              Tindak Lanjut</button>
            <button onClick={()=>
              onTutup(t.id)}>
              Tutup</button>
          </div>
        </div>))}

      {difilter.length === 0 && (
        <p className="kosong">
          Belum ada temuan untuk filter ini</p>)}
    </div>);
}
