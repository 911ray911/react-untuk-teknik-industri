function LPResult({ result }) {
  if (!result) return null;
  return (
    <div className="p-6 bg-green-50 rounded-lg">
      <h3 className="text-lg font-bold
        text-green-800">Solusi Optimal</h3>
      <p className="text-3xl font-mono
        text-green-700 mt-2">
        Rp {result.objective.toLocaleString()}
      </p>
      <div className="mt-4 space-y-2">
        {Object.entries(result.solution)
          .map(([k,v])=>(
            <div key={k}
              className="flex justify-between
              border-b pb-1">
              <span>{k}</span>
              <span className="font-bold">
                {Math.round(v)} unit</span>
            </div>))}
      </div>
      <div className="mt-4">
        <h4 className="font-semibold">
          Shadow Price</h4>
        {Object.entries(result.shadow_prices)
          .map(([k,v])=>(
            <p key={k}>{k}: Rp
              {Math.round(v).toLocaleString()}
              /unit</p>))}
      </div>
    </div>);}
