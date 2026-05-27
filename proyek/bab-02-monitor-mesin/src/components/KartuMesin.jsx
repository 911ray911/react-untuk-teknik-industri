import './KartuMesin.css';

const STATUS_CONFIG = {
  aktif: { label: 'Aktif', color: '#16a34a', bg: '#f0fdf4', icon: '🟢' },
  berhenti: { label: 'Berhenti', color: '#dc2626', bg: '#fef2f2', icon: '🔴' },
  maintenance: { label: 'Maintenance', color: '#ca8a04', bg: '#fefce8', icon: '🟡' },
};

export default function KartuMesin({ mesin, onToggle }) {
  const { id, nama, status, suhu, utilisasi } = mesin;
  const cfg = STATUS_CONFIG[status];

  const borderColor =
    status === 'aktif' ? '#16a34a' : status === 'berhenti' ? '#dc2626' : '#ca8a04';

  return (
    <div
      className="kartu-mesin"
      style={{ borderColor, backgroundColor: cfg.bg }}
    >
      <div className="kartu-header">
        <h2>{nama}</h2>
        <span className="status-badge" style={{ backgroundColor: cfg.color }}>
          {cfg.icon} {cfg.label}
        </span>
      </div>
      <div className="kartu-body">
        <div className="info-row">
          <span className="info-label">🌡️ Suhu</span>
          <span className="info-value">{suhu}°C</span>
        </div>
        <div className="info-row">
          <span className="info-label">⚙️ Utilisasi</span>
          <span className="info-value">{utilisasi}%</span>
        </div>
      </div>
      <button
        className="toggle-btn"
        onClick={() => onToggle(id)}
        style={{ backgroundColor: cfg.color }}
      >
        Ganti Status
      </button>
    </div>
  );
}
