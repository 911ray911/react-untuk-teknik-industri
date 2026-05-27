import { useState, useEffect } from 'react';

const DATA_AWAL = [
  { id: 1, nama: 'CNC Milling-01', status: 'aktif',
    suhu: 62, utilisasi: 87 },
  { id: 2, nama: 'CNC Turning-02', status: 'aktif',
    suhu: 58, utilisasi: 73 },
  { id: 3, nama: 'Injection Molding-03',
    status: 'berhenti', suhu: 31, utilisasi: 0 },
  { id: 4, nama: 'Laser Cutting-04',
    status: 'maintenance', suhu: 25, utilisasi: 0 },
];

function App() {
  const [dataMesin, setDataMesin] = useState(DATA_AWAL);

  function toggleStatus(id) {
    setDataMesin(prev =>
      prev.map(m =>
        m.id === id
          ? { ...m, status: m.status === 'aktif'
                ? 'berhenti' : 'aktif' }
          : m
      )
    );
  }

  return (
    <div className="dashboard">
      <h2>Status Mesin Produksi</h2>
      <div className="grid-kartu">
        {dataMesin.map(mesin => (
          <KartuMesin
            key={mesin.id}
            mesin={mesin}
            onToggle={() => toggleStatus(mesin.id)}
          />
        ))}
      </div>
    </div>
  );
}

function KartuMesin({ mesin, onToggle }) {
  const warnaStatus = {
    aktif: '#22c55e',
    berhenti: '#ef4444',
    maintenance: '#f59e0b',
  };

  return (
    <div className="kartu-mesin"
      style={{ borderLeft: `4px solid
        ${warnaStatus[mesin.status]}` }}>
      <div className="kartu-header">
        <h3>{mesin.nama}</h3>
        <span className="badge">
          {mesin.status.toUpperCase()}
        </span>
      </div>
      <div className="kartu-body">
        <div className="metrik">
          <span>Suhu</span>
          <strong>{mesin.suhu}[C]</strong>
        </div>
        <div className="metrik">
          <span>Utilisasi</span>
          <strong>{mesin.utilisasi}%</strong>
        </div>
      </div>
      <button onClick={onToggle}
        disabled={mesin.status === 'maintenance'}>
        Toggle Status
      </button>
    </div>
  );
}
