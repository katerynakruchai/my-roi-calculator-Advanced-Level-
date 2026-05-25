import { formatCurrency } from '../utils/calculations';

function MetricCard({ label, value, highlight }) {
  return (
    <div className={`metric-card${highlight ? ' metric-card--highlight' : ''}`}>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  );
}

function Results({ roi, payback, netProfit }) {
  const roiFormatted = Number.isFinite(roi) ? roi.toFixed(1) + '%' : '—';
  const paybackFormatted = payback === 'Never' ? 'Never' : payback + ' months';
  const netProfitFormatted = Number.isFinite(netProfit) ? formatCurrency(netProfit) : '—';

  return (
    <div className="card">
      <h2 className="card-title">Results</h2>
      <div className="metrics-grid">
        <MetricCard label="ROI" value={roiFormatted} highlight />
        <MetricCard label="Payback Period" value={paybackFormatted} />
        <MetricCard label="Total Net Profit" value={netProfitFormatted} />
      </div>
    </div>
  );
}

export default Results;
