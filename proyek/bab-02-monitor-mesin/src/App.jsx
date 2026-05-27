import { useState, useEffect } from 'react';
import KartuMesin from './components/KartuMesin';
import './App.css';

const API_URL = '/api/mesin';

function App() {
  const [mesin, setMesin] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: Gagal memuat data`);
        return res.json();
      })
      .then((data) => {
        setMesin(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const toggleStatus = (id) => {
    setMesin((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const urutan = ['aktif', 'maintenance', 'berhenti'];
        const idxSekarang = urutan.indexOf(m.status);
        const idxBaru = (idxSekarang + 1) % urutan.length;
        return { ...m, status: urutan[idxBaru] };
      })
    );
  };

  if (loading) return <div className="loading">⏳ Memuat data mesin...</div>;
  if (error) return <div className="error">❌ Gagal memuat data: {error}</div>;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏭 Monitor Status Mesin</h1>
        <p>Pantau status, suhu, dan utilisasi mesin secara real-time</p>
      </header>
      <div className="mesin-grid">
        {mesin.map((m) => (
          <KartuMesin key={m.id} mesin={m} onToggle={toggleStatus} />
        ))}
      </div>
    </div>
  );
}

export default App;
