function FormGembaWalk({ onSubmit }) {
  const [observasi, setObservasi] = useState({
    area: '',
    temuan: '',
    kategori: '',
    prioritas: 'sedang',
    foto: [],
    tindakan: '',
    penanggungJawab: '',
  });

  const KATEGORI = [
    'Keselamatan', 'Kualitas', 'Produktivitas',
    'Lingkungan', 'Peralatan', 'Material'];

  const handleSubmit = () => {
    const data = {
      ...observasi,
      timestamp: new Date().toISOString(),
      lokasi: null,
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          data.lokasi = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          onSubmit(data);
        },
        () => onSubmit(data)
      );
    } else {
      onSubmit(data);
    }
  };

  return (
    <div className="form-gemba">
      <h2>Gemba Walk Observasi</h2>

      <label>Area / Stasiun Kerja
        <input value={observasi.area}
          onChange={e=>setObservasi(prev=>({
            ...prev, area: e.target.value}))}
          placeholder="contoh: Assembly Line 3"/>
      </label>

      <label>Kategori Temuan
        <select value={observasi.kategori}
          onChange={e=>setObservasi(prev=>({
            ...prev, kategori: e.target.value}))}>
          <option value="">Pilih kategori</option>
          {KATEGORI.map(k => (
            <option key={k}>{k}</option>))}
        </select>
      </label>

      <label>Temuan / Observasi
        <textarea value={observasi.temuan}
          onChange={e=>setObservasi(prev=>({
            ...prev, temuan: e.target.value}))}
          rows={4}
          placeholder="Deskripsikan apa yang
            Anda amati..."/>
      </label>

      <label>Prioritas
        <div className="pilihan-prioritas">
          {[
            {v:'rendah',l:'Rendah'},
            {v:'sedang',l:'Sedang'},
            {v:'tinggi',l:'Tinggi'},
            {v:'kritis',l:'Kritis'},
          ].map(p => (
            <label key={p.v}
              className={`prioritas-${p.v}`}>
              <input type="radio"
                name="prioritas" value={p.v}
                checked={
                  observasi.prioritas===p.v}
                onChange={()=>setObservasi(
                  prev=>({...prev,
                    prioritas:p.v}))}/>
              {p.l}
            </label>))}
        </div>
      </label>

      <label>Tindakan yang Disarankan
        <input value={observasi.tindakan}
          onChange={e=>setObservasi(prev=>({
            ...prev, tindakan: e.target.value}))}
          placeholder="Apa yang perlu dilakukan?"/>
      </label>

      <label>Penanggung Jawab
        <input value={observasi.penanggungJawab}
          onChange={e=>setObservasi(prev=>({
            ...prev,
            penanggungJawab: e.target.value}))}
          placeholder="Nama atau inisial"/>
      </label>

      <button onClick={handleSubmit}
        className="btn-submit">
        Simpan Observasi
      </button>

      <div className="gemba-meta">
        <span>Timestamp akan otomatis tercatat</span>
        <span>Lokasi akan diambil dari GPS</span>
      </div>
    </div>);
}
