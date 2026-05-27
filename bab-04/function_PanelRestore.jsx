function PanelRestore() {
  const [status, setStatus] = useState('');

  const handleRestore = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setStatus('Memvalidasi file...');

    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const backup = JSON.parse(
          ev.target.result);
        if (!backup.data
          || !Array.isArray(backup.data)) {
          setStatus('File backup tidak valid');
          return;
        }
        setStatus(`Ditemukan ${backup.data.length}`
          + ' material. Konfirmasi restore?');
      } catch {
        setStatus('File bukan JSON yang valid');
      }
    };
    reader.readAsText(file);
  };

  const konfirmasiRestore = async (data) => {
    setStatus('Merestore...');
    const res = await fetch(
      '/api/material/restore',
      {method:'POST',
       headers:{'Content-Type':'application/json'},
       body:JSON.stringify({data})});
    if (res.ok) {
      setStatus('Restore berhasil. '
        + 'Muat ulang halaman.');
    } else {
      setStatus('Restore gagal.');
    }
  };

  return (
    <div className="panel-restore">
      <h3>Restore Data Inventori</h3>
      <input type="file" accept=".json"
        onChange={handleRestore} />
      <p>{status}</p>
    </div>);
}
