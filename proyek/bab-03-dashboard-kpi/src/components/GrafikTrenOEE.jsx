import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { THRESHOLDS } from '../utils/thresholds';

export default function GrafikTrenOEE({ data }) {
  if (!data || data.length === 0) {
    return <div className="chart-empty">Belum ada data tren OEE</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="tanggal" tick={{ fontSize: 12, fill: '#6b7280' }} />
        <YAxis domain={[50, 100]} tick={{ fontSize: 12, fill: '#6b7280' }} unit="%" />
        <Tooltip
          formatter={(value) => [`${value}%`, 'OEE']}
          contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb' }}
        />
        <ReferenceLine
          y={THRESHOLDS.OEE.good}
          stroke="#16a34a"
          strokeDasharray="5 5"
          label={{ value: 'Target 85%', position: 'right', fontSize: 11, fill: '#16a34a' }}
        />
        <Line
          type="monotone"
          dataKey="oee"
          stroke="#2563eb"
          strokeWidth={2.5}
          dot={{ fill: '#2563eb', r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
