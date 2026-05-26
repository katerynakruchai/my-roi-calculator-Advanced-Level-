import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';

const ACCENT_DARK  = '#3399ff';
const ACCENT_LIGHT = '#2563eb';

// Colors that differ between dark and light themes
const THEME_COLORS = {
  dark:  { grid: '#2a2a4a', tick: '#a0aec0', ref: '#888888' },
  light: { grid: '#e2e8f0', tick: '#4a5568', ref: '#94a3b8' },
};

function formatYAxis(value) {
  if (Math.abs(value) >= 1000) {
    return '$' + (value / 1000).toFixed(0) + 'k';
  }
  return '$' + value;
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    const formatted = '$' + Math.round(value).toLocaleString('en-US');
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-month">Month {label}</p>
        <p className="chart-tooltip-value">{formatted}</p>
      </div>
    );
  }
  return null;
}

function CashFlowChart({ data, theme = 'dark' }) {
  const accent = theme === 'light' ? ACCENT_LIGHT : ACCENT_DARK;
  const colors = THEME_COLORS[theme] ?? THEME_COLORS.dark;

  return (
    <div className="card">
      <h2 className="card-title">Cumulative Cash Flow</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
          <XAxis
            dataKey="month"
            label={{ value: 'Month', position: 'insideBottom', offset: -4, fill: colors.tick }}
            tick={{ fill: colors.tick, fontSize: 12 }}
          />
          <YAxis
            tickFormatter={formatYAxis}
            tick={{ fill: colors.tick, fontSize: 12 }}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            y={0}
            stroke={colors.ref}
            strokeDasharray="6 3"
            label={{ value: 'Break-even', fill: colors.ref, fontSize: 11 }}
          />
          <Line
            type="monotone"
            dataKey="cashFlow"
            stroke={accent}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: accent }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CashFlowChart;
