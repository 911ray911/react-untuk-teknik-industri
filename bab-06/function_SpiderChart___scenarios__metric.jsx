function SpiderChart({ scenarios, metrics }) {
  const cx=200, cy=200, r=150;
  const n = metrics.length;
  const angleSlice = (2*Math.PI)/n;

  const getPoint = (value, max, i) => {
    const ratio = value/max;
    const angle = angleSlice*i - Math.PI/2;
    return {
      x: cx + r*ratio*Math.cos(angle),
      y: cy + r*ratio*Math.sin(angle)
    };};

  const maxes = {};
  metrics.forEach(m => {
    maxes[m.key] = Math.max(
      ...scenarios.map(s=>s[m.key]));});

  return (
    <div className="flex flex-wrap gap-8
      justify-center">
      {scenarios.map((s,si)=>(
        <svg key={si} width={420} height={420}>
          <text x={cx} y={20}
            textAnchor="middle" fontSize={14}
            fontWeight="bold">{s.name}</text>
          {[0.2,0.4,0.6,0.8,1.0].map(lev=>(
            <polygon key={lev}
              points={metrics.map((_,i)=>{
                const pt=getPoint(lev*maxes[
                  metrics[i].key],maxes[metrics[i].key],i);
                return `${pt.x},${pt.y}`;
              }).join(' ')}
              fill="none" stroke="#e5e7eb"
              strokeWidth={0.5}/>))}
          {Array.from({length:n},(_,i)=>(<line
            key={`a${i}`} x1={cx} y1={cy}
            x2={getPoint(maxes[metrics[i].key],
              maxes[metrics[i].key],i).x}
            y2={getPoint(maxes[metrics[i].key],
              maxes[metrics[i].key],i).y}
            stroke="#d1d5db" strokeWidth={0.5}/>))}
          <polygon points={metrics.map((m,i)=>{
            const pt=getPoint(s[m.key],
              maxes[m.key],i);
            return `${pt.x},${pt.y}`;
          }).join(' ')}
            fill={`rgba(59,130,246,
              ${0.2+si*0.2})`}
            stroke="#3b82f6" strokeWidth={2}/>
          {metrics.map((m,i)=>{
            const pt=getPoint(maxes[m.key],
              maxes[m.key],i);
            return <text key={`l${i}`}
              x={pt.x} y={pt.y} fontSize={11}
              textAnchor="middle"
              fill="#6b7280">{m.label}</text>;})}
        </svg>))}
    </div>);}
