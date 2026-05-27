import { useState, useRef, useEffect } from 'react';

const MACHINES = ['Mesin A', 'Mesin B', 'Mesin C'];

export default function SimulatorJobShop({
  jobs,
  onAddJob,
  onRemoveJob,
  onScheduleComplete,
  status,
  setStatus,
  metrics,
}) {
  const [name, setName] = useState('');
  const [processingTime, setProcessingTime] = useState('');
  const [machine, setMachine] = useState(MACHINES[0]);
  const workerRef = useRef(null);

  // Cleanup worker on unmount
  useEffect(() => {
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !processingTime || Number(processingTime) <= 0) return;

    onAddJob({
      name: name.trim(),
      processingTime: Number(processingTime),
      machine,
    });

    setName('');
    setProcessingTime('');
    setMachine(MACHINES[0]);
  };

  const handleOptimize = () => {
    if (jobs.length === 0 || status === 'running') return;

    setStatus('running');

    // Terminate previous worker if any
    if (workerRef.current) {
      workerRef.current.terminate();
    }

    // Create new Web Worker
    const worker = new Worker(
      new URL('../workers/scheduler.worker.js', import.meta.url),
      { type: 'module' }
    );
    workerRef.current = worker;

    worker.onmessage = (e) => {
      onScheduleComplete(e.data);
      worker.terminate();
      workerRef.current = null;
    };

    worker.onerror = (err) => {
      console.error('Worker error:', err);
      setStatus('idle');
      worker.terminate();
      workerRef.current = null;
    };

    // Send jobs to worker
    worker.postMessage({ jobs });
  };

  return (
    <div className="card">
      <h2>➕ Tambah Job</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="job-name">Nama Job</label>
          <input
            id="job-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Potong Plat"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="job-time">Waktu Proses (jam)</label>
          <input
            id="job-time"
            type="number"
            value={processingTime}
            onChange={(e) => setProcessingTime(e.target.value)}
            placeholder="Contoh: 4"
            min="1"
            step="1"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="job-machine">Mesin</label>
          <select
            id="job-machine"
            value={machine}
            onChange={(e) => setMachine(e.target.value)}
          >
            {MACHINES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Tambahkan
        </button>
      </form>

      {/* Job List */}
      <div className="job-list">
        <h3>
          📝 Daftar Job ({jobs.length})
        </h3>
        {jobs.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Belum ada job. Tambahkan di atas.
          </p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="job-item">
              <div className="job-item-info">
                <span className="job-name">{job.name}</span>
                <span className="job-time">{job.processingTime} jam</span>
                <span className="job-machine">{job.machine}</span>
              </div>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onRemoveJob(job.id)}
                title="Hapus job"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* Optimize Button */}
      <button
        className="btn btn-success"
        onClick={handleOptimize}
        disabled={jobs.length === 0 || status === 'running'}
      >
        {status === 'running' ? (
          <>
            <span className="spinner" /> Mengoptimalkan...
          </>
        ) : (
          '🚀 Optimasi Penjadwalan'
        )}
      </button>

      {/* Status */}
      <div className={`status-bar status-${status}`}>
        {status === 'idle' && 'Siap untuk optimasi'}
        {status === 'running' && 'Web Worker sedang menghitung jadwal optimal...'}
        {status === 'done' && '✅ Penjadwalan selesai!'}
      </div>

      {/* Metrics */}
      {metrics && (
        <div className="metrics">
          <div className="metric-card">
            <div className="metric-label">Makespan</div>
            <div className="metric-value">{metrics.makespan}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Total Job</div>
            <div className="metric-value">{metrics.totalJobs}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Utilisasi</div>
            <div className="metric-value">{metrics.utilization}%</div>
          </div>
        </div>
      )}

      {/* Worker Note */}
      <div className="worker-note">
        💡 Penjadwalan dijalankan di <code>Web Worker</code> (background thread)
        menggunakan algoritma <strong>Shortest Processing Time (SPT)</strong>.
        UI tetap responsif saat komputasi berjalan.
      </div>
    </div>
  );
}
