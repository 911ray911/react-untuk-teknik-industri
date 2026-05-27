function LPGraph({ solution, constraints }) {
  const w = 500, h = 500, margin = 50;
  const xMax = Math.max(
    ...constraints.map(c=>c.rhs/c.coefs.x1), 30);
  const yMax = Math.max(
    ...constraints.map(c=>c.rhs/c.coefs.x2), 30);
  const sx = (v) => margin + (v/xMax)*(w-2*margin);
  const sy = (v) => h - margin
    - (v/yMax)*(h-2*margin);

  return (
    <svg width={w} height={h}
      className="bg-white rounded">
      {[0,10,20,30].map(v=>(
        <g key={v}>
          <line x1={sx(v)} y1={margin}
            x2={sx(v)} y2={h-margin}
            stroke="#e5e7eb" strokeWidth={0.5}/>
          <text x={sx(v)} y={h-margin+20}
            fontSize={10} textAnchor="middle">
            {v}</text>
        </g>))}
      {constraints.map((c,i)=>{
        const x1=0, y1=c.rhs/c.coefs.x2;
        const x2=c.rhs/c.coefs.x1, y2=0;
        return <line key={i}
          x1={sx(x1)} y1={sy(y1)}
          x2={sx(x2)} y2={sy(y2)}
          stroke="#ef4444" strokeWidth={2}/>;})}
      {solution && (
        <circle cx={sx(solution.x1)}
          cy={sy(solution.x2)} r={8}
          fill="#22c55e" stroke="#166534"
          strokeWidth={2}/>)}
    </svg>);}
