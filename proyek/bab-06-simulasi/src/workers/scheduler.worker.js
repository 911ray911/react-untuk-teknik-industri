/**
 * scheduler.worker.js — Web Worker untuk algoritma penjadwalan Job Shop
 *
 * Algoritma: Shortest Processing Time (SPT) per mesin
 * - Job diurutkan berdasarkan processing time (terpendek dulu) per mesin
 * - Setiap mesin memproses job secara sekuensial
 * - Tidak ada preemption (job tidak bisa di-interrupt)
 */

// --- Scheduling Algorithm (SPT: Shortest Processing Time) ---
function scheduleJobs(jobs) {
  // Group jobs by machine
  const machineJobs = {};
  jobs.forEach((job) => {
    if (!machineJobs[job.machine]) {
      machineJobs[job.machine] = [];
    }
    machineJobs[job.machine].push(job);
  });

  // For each machine, sort jobs by processing time (shortest first)
  // This is the SPT (Shortest Processing Time) rule
  Object.keys(machineJobs).forEach((machine) => {
    machineJobs[machine].sort((a, b) => a.processingTime - b.processingTime);
  });

  // Track machine end times
  const machineEndTimes = {};

  // Build schedule
  const schedule = [];

  // Process each machine's jobs
  Object.keys(machineJobs).forEach((machine) => {
    let currentTime = 0;
    machineJobs[machine].forEach((job) => {
      schedule.push({
        jobId: job.id,
        jobName: job.name,
        machine: job.machine,
        start: currentTime,
        duration: job.processingTime,
        end: currentTime + job.processingTime,
      });
      currentTime += job.processingTime;
    });
    machineEndTimes[machine] = currentTime;
  });

  // Calculate makespan (maximum completion time across all machines)
  const makespan = Math.max(...Object.values(machineEndTimes));

  // Calculate utilization: (total processing time) / (makespan * number of machines)
  const totalProcessingTime = jobs.reduce((sum, j) => sum + j.processingTime, 0);
  const machineCount = Object.keys(machineEndTimes).length;
  const utilization = machineCount > 0
    ? Math.round((totalProcessingTime / (makespan * machineCount)) * 100)
    : 0;

  return {
    schedule,
    metrics: {
      makespan,
      totalJobs: jobs.length,
      utilization,
    },
  };
}

// --- Worker message handler ---
self.onmessage = (e) => {
  const { jobs } = e.data;

  // Simulate a brief computation delay (to demonstrate Worker benefit)
  const startTime = performance.now();

  const result = scheduleJobs(jobs);

  const elapsed = performance.now() - startTime;
  result.metrics.computationTimeMs = Math.round(elapsed);

  self.postMessage(result);
};
