function KomponenImpor({ onImport }) {
  const [preview, setPreview] = useState([]);
  const [error, setError] = useState('');

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const lines = ev.target.result
        .split('\n').filter(l=>l.trim());
      if (lines.length < 2) {
        setError('File CSV kosong'); return;
      }
      const headers = lines[0].split(',');
      const required = ['nama','kategori',
        'stok','satuan'];
      const missing = required.filter(
        h=>!headers.includes(h));
      if (missing.length) {
        setError(`Kolom kurang: ${missing}`);
        return;
      }
      const parsed = lines.slice(1).map(line=>{
        const vals = line.split(',');
        return headers.reduce((obj,h,i)=>
          ({...obj,[h.trim()]:vals[i]?.trim()}),
          { stok:0, stokMinimum:0 });
      });
      setPreview(parsed); setError('');
    };
    reader.readAsText(file);
  };

  return (
    <div className="panel-impor">
      <h3>Impor Material dari CSV</h3>
      <input type="file" accept=".csv"
        onChange={handleFile} />
      {error && <div className="error">{error}</div>}
      {preview.length > 0 && (
        <>
          <p>{preview.length} baris siap diimpor</p>
          <button onClick={()=>onImport(preview)}>
            Konfirmasi Impor</button>
        </>)}
    </div>);
}
