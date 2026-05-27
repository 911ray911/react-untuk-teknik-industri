import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import { THRESHOLDS, evaluateThreshold, thresholdColor } from '../utils/thresholds';

export default function GrafikThroughput({ data }) {
  if (!data || data.length === 0) {
    return <div className="chart-empty">Belum ada data throughput</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="mesin" tick={{ fontSize: 11, fill: '#6b7280' }} />
        <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} unit=" u/j" />
        <Tooltip
          formatter={(value) => [`${value} unit/jam`, 'Throughput']}
          contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb' }}
        />
        <ReferenceLine
          y={THRESHOLDS.throughput.good}
          stroke="#16a34a"
          strokeDasharray="5 5"
          label={{ value: 'Target 120', position: 'right', fontSize: 11, fill: '#16a34a' }}
        />
        <Bar dataKey="throughput" radius={[4, 4, 0, 0]}>
          {data.map((entry, i) => (
            <Cell
              key={i}
              fill={thresholdColor(evaluateThreshold('throughput', entry.throughput))}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
