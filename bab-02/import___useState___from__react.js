import { useState } from 'react';

function KartuStatusMesin() {
  const [status, setStatus] = useState('aktif');

  return (
    <div className="kartu">
      <h3>Mesin CNC-01</h3>
      <span className={`status-badge ${status}`}>
        {status === 'aktif' ? 'Beroperasi' : 'Berhenti'}
      </span>
      <button onClick={() => setStatus('berhenti')}>
        Hentikan
      </button>
    </div>
  );
}
