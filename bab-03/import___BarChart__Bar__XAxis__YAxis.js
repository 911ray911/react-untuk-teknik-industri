import { BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
  ResponsiveContainer } from 'recharts';

function GrafikThroughput({ data }) {
  return (
    <div className="panel">
      <h3>Throughput per Mesin</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="mesin" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="unit" fill="#3b82f6"
               name="Aktual" />
          <Bar dataKey="target" fill="#e5e7eb"
               name="Target" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
