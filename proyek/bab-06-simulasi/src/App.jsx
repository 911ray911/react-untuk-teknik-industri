import { useState, useCallback } from 'react';
import SimulatorJobShop from './components/SimulatorJobShop';
import GanttChart from './components/GanttChart';

const SAMPLE_JOBS = [
  { id: 1, name: 'Potong Plat', processingTime: 4, machine: 'Mesin A' },
  { id: 2, name: 'Bubut Poros', processingTime: 6, machine: 'Mesin B' },
  { id: 3, name: 'Fraish Alur', processingTime: 3, machine: 'Mesin A' },
  { id: 4, name: 'Bor Lubang', processingTime: 2, machine: 'Mesin C' },
  { id: 5, name: 'Gerinda Rata', processingTime: 5, machine: 'Mesin B' },
];

export default function App() {
  const [jobs, setJobs] = useState(SAMPLE_JOBS);
  const [schedule, setSchedule] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | running | done

  const handleAddJob = useCallback((job) => {
    setJobs((prev) => [...prev, { ...job, id: Date.now() }]);
  }, []);

  const handleRemoveJob = useCallback((id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    setSchedule([]);
    setMetrics(null);
    setStatus('idle');
  }, []);

  const handleScheduleComplete = useCallback((result) => {
    setSchedule(result.schedule);
    setMetrics(result.metrics);
    setStatus('done');
  }, []);

  return (
    <div>
      <header className="app-header">
        <h1>🏭 Simulasi Job Shop Scheduling</h1>
        <p className="subtitle">
          Bab 06: Simulasi &amp; Optimasi — Penjadwalan dengan Web Worker
        </p>
      </header>

      <div className="app-layout">
        <SimulatorJobShop
          jobs={jobs}
          onAddJob={handleAddJob}
          onRemoveJob={handleRemoveJob}
          onScheduleComplete={handleScheduleComplete}
          status={status}
          setStatus={setStatus}
          metrics={metrics}
        />

        <div className="card">
          <h2>📊 Gantt Chart — Hasil Penjadwalan</h2>
          {schedule.length > 0 ? (
            <GanttChart schedule={schedule} />
          ) : (
            <div className="empty-state">
              <span style={{ fontSize: '3rem' }}>📋</span>
              <p>
                {status === 'running'
                  ? 'Mengoptimalkan penjadwalan...'
                  : 'Tambahkan job lalu klik "Optimasi Penjadwalan" untuk melihat Gantt Chart'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
