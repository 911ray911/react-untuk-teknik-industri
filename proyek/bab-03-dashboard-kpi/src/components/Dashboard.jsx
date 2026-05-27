import useAPI from '../hooks/useAPI';
import KartuKPI from './KartuKPI';
import GrafikTrenOEE from './GrafikTrenOEE';
import GrafikThroughput from './GrafikThroughput';
import TabelDefect from './TabelDefect';
import './Dashboard.css';

export default function Dashboard() {
  const { data: ringkasan, loading: loadRingkasan, error: errRingkasan } =
    useAPI('/api/ringkasan');
  const { data: trendOEE, loading: loadTrend, error: errTrend } =
    useAPI('/api/trendOEE');
  const { data: throughputMesin, loading: loadTPM, error: errTPM } =
    useAPI('/api/throughputMesin');
  const { data: defectLog, loading: loadDefect, error: errDefect } =
    useAPI('/api/defectLog');

  const isLoading = loadRingkasan || loadTrend || loadTPM || loadDefect;
  const errors = [errRingkasan, errTrend, errTPM, errDefect].filter(Boolean);

  if (isLoading) {
    return <div className="dashboard-loading">⏳ Memuat dashboard KPI...</div>;
  }

  if (errors.length > 0) {
    return (
      <div className="dashboard-error">
        ❌ Gagal memuat data:
        <ul>
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📊 Dashboard KPI Produksi</h1>
        <p>Ringkasan performa lini produksi — data diperbarui setiap 30 detik</p>
      </header>

      {/* Baris KPI Cards */}
      <section className="kpi-row">
        <KartuKPI
          label="OEE"
          value={`${ringkasan?.oee ?? 0}%`}
          target={85}
          type="OEE"
        />
        <KartuKPI
          label="Throughput"
          value={`${ringkasan?.throughput ?? 0} unit/jam`}
          target={120}
          type="throughput"
        />
        <KartuKPI
          label="Defect Rate"
          value={`${ringkasan?.defectRate ?? 0}%`}
          target={3}
          type="defectRate"
        />
      </section>

      {/* Grafik */}
      <section className="chart-grid">
        <div className="chart-card">
          <h3>Tren OEE (7 Hari Terakhir)</h3>
          <GrafikTrenOEE data={trendOEE} />
        </div>
        <div className="chart-card">
          <h3>Throughput per Mesin</h3>
          <GrafikThroughput data={throughputMesin} />
        </div>
      </section>

      {/* Tabel Defect */}
      <section className="table-section">
        <h3>📋 Log Defect Terbaru</h3>
        <TabelDefect data={defectLog} />
      </section>
    </div>
  );
}
