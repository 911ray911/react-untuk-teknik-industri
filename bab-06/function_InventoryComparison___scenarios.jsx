function InventoryComparison({ scenarios }) {
  const [results, setResults] = useState([]);
  const workerRef = useRef(null);

  useEffect(() => {
    workerRef.current = new Worker(
      new URL('../workers/inventory-mc.worker.js',
        import.meta.url));
    return () => workerRef.current?.terminate();
  }, []);

  async function runAll() {
    const allResults = [];
    for(const s of scenarios) {
      const res = await new Promise(resolve => {
        workerRef.current.onmessage = e =>
          resolve(e.data);
        workerRef.current.postMessage(s);
      });
      allResults.push(res);
    }
    setResults(allResults);
  }

  return (
    <div>
      <button onClick={runAll}
        className="px-4 py-2 bg-purple-600
        text-white rounded mb-4">
        Jalankan Semua Skenario
      </button>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 text-left">Q</th>
            <th className="p-2 text-left">R</th>
            <th className="p-2 text-right">
              Biaya/Hari</th>
            <th className="p-2 text-right">
              Service Level</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r,i)=>(
            <tr key={i}
              className="border-b hover:bg-gray-50">
              <td className="p-2">{r.Q}</td>
              <td className="p-2">{r.R}</td>
              <td className="p-2 text-right">
                Rp {r.avgDailyCost.toFixed(0)}
              </td>
              <td className="p-2 text-right">
                {(r.summary.serviceLevel*100)
                  .toFixed(1)}%</td>
            </tr>))}
        </tbody>
      </table>
    </div>);}
