import { evaluateThreshold, thresholdColor } from '../utils/thresholds';
import './TabelDefect.css';

export default function TabelDefect({ data }) {
  if (!data || data.length === 0) {
    return <div className="chart-empty">Belum ada log defect</div>;
  }

  return (
    <div className="tabel-wrapper">
      <table className="tabel-defect">
        <thead>
          <tr>
            <th>#</th>
            <th>Mesin</th>
            <th>Jenis Defect</th>
            <th>Jumlah</th>
            <th>Defect Rate</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => {
            const status = evaluateThreshold('defectRate', row.defectRate);
            const color = thresholdColor(status);
            return (
              <tr key={row.id || i}>
                <td className="col-no">{i + 1}</td>
                <td className="col-mesin">{row.mesin}</td>
                <td>{row.jenisDefect}</td>
                <td className="col-num">{row.jumlah}</td>
                <td className="col-num">{row.defectRate}%</td>
                <td>
                  <span className="defect-badge" style={{ backgroundColor: color }}>
                    {status === 'good' ? 'OK' : status === 'warning' ? 'WASPADA' : 'KRITIS'}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
