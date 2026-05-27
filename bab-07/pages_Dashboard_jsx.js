// pages/Dashboard.jsx
import { logger } from '../utils/logger';

function Dashboard() {
  useEffect(() => {
    logger.info('Dashboard dimuat', {
      userId: user?.id,
      role: user?.role
    });
  }, []);

  async function handleGenerateSchedule() {
    const startTime = performance.now();
    try {
      const result = await scheduleAPI.generate({
        jobs, machines });
      const duration =
        performance.now() - startTime;
      logger.info('Jadwal berhasil digenerate', {
        jobCount: jobs.length,
        machineCount: machines.length,
        makespan: result.makespan,
        durationMs: Math.round(duration)
      });
    } catch (err) {
      logger.error('Gagal generate jadwal', {
        jobCount: jobs.length,
        error: err.message
      });
    }
  }

  return (/* ... */);}
