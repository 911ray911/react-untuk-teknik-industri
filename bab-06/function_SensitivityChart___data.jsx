function SensitivityChart({ data }) {
  const w=600, h=300, pad=60;
  const vals = data.results.map(r=>r.objective);
  const yMin = Math.min(...vals)*0.9;
  const yMax = Math.max(...vals)*1.1;
  const xVals = data.results.map(r=>r.paramValue);

  const sx = (v) => pad
    + ((v-xVals[0])/(xVals[xVals.length-1]-xVals[0]))
    * (w-2*pad);
  const sy = (v) => h-pad
    - ((v-yMin)/(yMax-yMin))*(h-2*pad);

  const points = data.results.map(r=>
    `${sx(r.paramValue)},${sy(r.objective)}`);

  return (
    <svg width={w} height={h}
      className="bg-white rounded shadow">
      <polyline points={points.join(' ')}
        fill="none" stroke="#3b82f6"
        strokeWidth={2}/>
      {data.results.map((r,i)=>(
        <circle key={i} cx={sx(r.paramValue)}
          cy={sy(r.objective)} r={3}
          fill={r.feasible ? '#22c55e':'#ef4444'}/>
      ))}
    </svg>);}
