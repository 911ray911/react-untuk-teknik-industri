function GanttChart({ schedule, machines }) {
  const maxTime = Math.max(
    ...schedule.map(s=>s.endTime));
  const barH=30, pad=40, w=800;
  const sc = (t) =>
    (t/maxTime)*(w-pad*2);
  const colors = ['#3b82f6','#ef4444',
    '#22c55e','#f59e0b','#8b5cf6'];

  return (<div className="gantt-chart">
    <svg width={w} height={
      machines.length*(barH+16)+40}>
      {Array.from({length:Math.ceil(maxTime)+1},
        (_,i)=>(<line key={`g${i}`}
          x1={pad+sc(i)} y1={0}
          x2={pad+sc(i)}
          y2={machines.length*(barH+16)}
          stroke="#e5e7eb"
          strokeDasharray="4 4"/>))}
      {schedule.map((s,idx)=>{
        const mi = machines.findIndex(
          m=>m.id===s.machineId);
        const x=pad+sc(s.startTime);
        const bw=sc(s.endTime)-sc(s.startTime);
        const y=mi*(barH+16)+8;
        return (<g key={idx}>
          <rect x={x} y={y}
            width={Math.max(bw,4)}
            height={barH} rx={4}
            fill={colors[idx%colors.length]}
            opacity={0.85}/>
          <text x={x+6}
            y={y+barH/2+4} fill="white"
            fontSize={11} fontWeight="bold">
            {s.jobName}</text></g>);})}
      {machines.map((m,idx)=>(
        <text key={`m${idx}`} x={pad-10}
          y={idx*(barH+16)+barH/2+26}
          textAnchor="end" fontSize={12}
          fill="#374151">{m.name}</text>))}
    </svg></div>);}
