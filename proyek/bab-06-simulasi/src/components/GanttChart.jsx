const COLORS = [
  '#2563eb', '#16a34a', '#dc2626', '#f59e0b', '#8b5cf6',
  '#06b6d4', '#ec4899', '#f97316', '#14b8a6', '#6366f1',
];

const BAR_HEIGHT = 36;
const ROW_GAP = 14;
const LEFT_LABEL_WIDTH = 120;
const TOP_AXIS_HEIGHT = 30;
const PADDING_RIGHT = 40;

export default function GanttChart({ schedule }) {
  if (!schedule || schedule.length === 0) return null;

  // Get unique machines and determine chart dimensions
  const machines = [...new Set(schedule.map((s) => s.machine))].sort();
  const maxTime = Math.max(...schedule.map((s) => s.start + s.duration));
  const chartWidth = Math.max(600, maxTime * 80 + LEFT_LABEL_WIDTH + PADDING_RIGHT);
  const chartHeight = machines.length * (BAR_HEIGHT + ROW_GAP) + TOP_AXIS_HEIGHT + 20;

  // Color map for jobs
  const jobColorMap = {};
  let colorIndex = 0;
  schedule.forEach((s) => {
    if (!(s.jobName in jobColorMap)) {
      jobColorMap[s.jobName] = COLORS[colorIndex % COLORS.length];
      colorIndex++;
    }
  });

  // Time axis ticks
  const tickInterval = Math.max(1, Math.ceil(maxTime / 10));
  const ticks = [];
  for (let t = 0; t <= maxTime; t += tickInterval) {
    ticks.push(t);
  }
  if (ticks[ticks.length - 1] !== maxTime) {
    ticks.push(maxTime);
  }

  const timeToX = (t) => LEFT_LABEL_WIDTH + t * 80;
  const machineToY = (machine) => {
    const idx = machines.indexOf(machine);
    return TOP_AXIS_HEIGHT + idx * (BAR_HEIGHT + ROW_GAP);
  };

  return (
    <div className="gantt-container">
      <svg
        className="gantt-svg"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        width="100%"
        height={chartHeight}
      >
        {/* Time Axis */}
        <g className="gantt-axis">
          {ticks.map((t) => (
            <g key={`tick-${t}`}>
              <line
                x1={timeToX(t)}
                y1={TOP_AXIS_HEIGHT - 5}
                x2={timeToX(t)}
                y2={chartHeight}
              />
              <text
                x={timeToX(t)}
                y={TOP_AXIS_HEIGHT - 10}
                textAnchor="middle"
              >
                {t}h
              </text>
            </g>
          ))}
        </g>

        {/* Machine rows */}
        {machines.map((machine) => {
          const y = machineToY(machine);
          return (
            <g key={`machine-${machine}`}>
              {/* Row label */}
              <text
                className="gantt-row-label"
                x={LEFT_LABEL_WIDTH - 8}
                y={y + BAR_HEIGHT / 2 + 5}
                textAnchor="end"
              >
                {machine}
              </text>
              {/* Row background */}
              <rect
                x={LEFT_LABEL_WIDTH}
                y={y}
                width={chartWidth - LEFT_LABEL_WIDTH - PADDING_RIGHT}
                height={BAR_HEIGHT}
                fill="#f8fafc"
                rx={4}
              />
            </g>
          );
        })}

        {/* Schedule bars */}
        {schedule.map((item, idx) => {
          const x = timeToX(item.start);
          const y = machineToY(item.machine);
          const w = Math.max(item.duration * 80, 4);
          const color = jobColorMap[item.jobName] || COLORS[0];

          return (
            <g key={`bar-${idx}`}>
              <rect
                className="gantt-bar"
                x={x + 2}
                y={y + 6}
                width={w - 4}
                height={BAR_HEIGHT - 12}
                fill={color}
                fillOpacity={0.85}
              />
              <text
                x={x + 8}
                y={y + BAR_HEIGHT / 2 + 4}
                fill="#fff"
                fontSize="11"
                fontWeight="600"
              >
                {item.duration > 1 ? item.jobName : item.jobName.charAt(0)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
