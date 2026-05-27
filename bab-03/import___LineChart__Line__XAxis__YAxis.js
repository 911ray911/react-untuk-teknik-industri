import { LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
  ReferenceLine, ResponsiveContainer }
  from 'recharts';

function GrafikTrenOEE({ data }) {
  return (
    <div className="panel">
      <h3>Tren OEE</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="jam" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend />
          <ReferenceLine y={85} stroke="#22c55e"
            strokeDasharray="5 5" label="Target 85%" />
          <Line type="monotone" dataKey="oee"
            stroke="#3b82f6" strokeWidth={2}
            name="OEE Aktual" />
          <Line type="monotone" dataKey="target"
            stroke="#9ca3af" strokeDasharray="4 4"
            name="Target" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
