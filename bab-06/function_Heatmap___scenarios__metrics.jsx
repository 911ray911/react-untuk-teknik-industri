function Heatmap({ scenarios, metrics }) {
  const allValues = scenarios.flatMap(s=>
    metrics.map(m=>s[m.key]));
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);

  const getColor = (val) => {
    const ratio = (val-minVal)/(maxVal-minVal);
    const r = Math.round(239 - ratio*180);
    const g = Math.round(68 + ratio*120);
    const b = Math.round(68 + ratio*80);
    return `rgb(${r},${g},${b})`;};

  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="p-2 bg-gray-50">Skenario</th>
            {metrics.map(m=>(
              <th key={m.key}
                className="p-2 bg-gray-50
                text-xs">{m.label}</th>))}
          </tr>
        </thead>
        <tbody>
          {scenarios.map(s=>(
            <tr key={s.name}>
              <td className="p-2 font-medium
                text-sm">{s.name}</td>
              {metrics.map(m=>(
                <td key={m.key} className="p-2
                  text-center text-sm font-mono"
                  style={{backgroundColor:
                    getColor(s[m.key])}}>
                  {s[m.key].toFixed(0)}
                </td>))}
            </tr>))}
        </tbody>
      </table>
    </div>);}
