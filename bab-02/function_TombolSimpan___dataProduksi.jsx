function TombolSimpan({ dataProduksi }) {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSimpan() {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/produksi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataProduksi),
      });
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      alert('Data tersimpan');
    } catch (err) {
      setError(err.message);
      console.error('Gagal menyimpan:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {error && (
        <div className="alert-error">
          Gagal menyimpan: {error}
        </div>
      )}
      <button onClick={handleSimpan}
              disabled={loading}>
        {loading ? 'Menyimpan...' : 'Simpan'}
      </button>
    </div>
  );
}
