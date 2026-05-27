import { evaluateThreshold, thresholdColor } from '../utils/thresholds';
import './KartuKPI.css';

export default function KartuKPI({ label, value, target, type }) {
  // Parse angka dari value string (contoh: "87%" → 87, "120 unit/jam" → 120)
  const num = parseFloat(value);
  const status = evaluateThreshold(type, num);
  const color = thresholdColor(status);

  const statusLabel = {
    good: 'Baik',
    warning: 'Perlu Perhatian',
    bad: 'Kritis',
  }[status];

  return (
    <div className="kartu-kpi" style={{ borderLeftColor: color }}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value" style={{ color }}>
        {value}
      </div>
      <div className="kpi-target">Target: {type === 'defectRate' ? `≤${target}%` : `≥${target}${type === 'throughput' ? ' unit/jam' : '%'}`}</div>
      <span className="kpi-status" style={{ backgroundColor: color }}>
        {statusLabel}
      </span>
    </div>
  );
}
