// workers/scheduler.worker.js
self.onmessage = function (e) {
  const { jobs, machines } = e.data;
  const sorted = [...jobs].sort(
    (a,b) => a.processingTime - b.processingTime);
  let schedule = [];
  const machineEndTimes = {};
  machines.forEach(m=>{
    machineEndTimes[m.id]=0;});

  sorted.forEach(job => {
    const selected = machines.reduce(
      (min,m)=>machineEndTimes[m.id] <
        machineEndTimes[min.id] ? m : min);
    const start = machineEndTimes[selected.id];
    const end = start + job.processingTime;
    machineEndTimes[selected.id] = end;
    schedule.push({ jobId:job.id,
      jobName:job.name,
      machineId:selected.id,
      startTime:start, endTime:end });});

  const makespan = Math.max(
    ...schedule.map(s=>s.endTime));
  self.postMessage({ schedule, makespan });};
