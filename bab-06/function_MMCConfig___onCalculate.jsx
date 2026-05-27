function MMCConfig({ onCalculate }) {
  const [params, setParams] = useState({
    lambda: 5, mu: 2, c: 3, maxN: 20 });

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <div className="grid grid-cols-2 gap-4">
        <label>
          Laju Kedatangan (lambda)
          <input type="number" value={params.lambda}
            onChange={e=>setParams(
              {...params,lambda:+e.target.value})}/>
        </label>
        <label>
          Laju Layanan (mu)
          <input type="number" value={params.mu}
            onChange={e=>setParams(
              {...params,mu:+e.target.value})}/>
        </label>
        <label>
          Jumlah Server (c)
          <input type="number" value={params.c}
            onChange={e=>setParams(
              {...params,c:+e.target.value})}/>
        </label>
      </div>
      <button onClick={()=>onCalculate(params)}
        className="mt-4 px-6 py-2 bg-blue-600
        text-white rounded">Hitung</button>
    </div>);}
