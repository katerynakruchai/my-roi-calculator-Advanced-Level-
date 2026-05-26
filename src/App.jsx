import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import {
  roiPercent,
  paybackPeriod,
  totalNetProfit,
  cumulativeCashFlow,
} from './utils/calculations';
import { exportToPdf } from './utils/exportPdf';
import EmbedModal from './components/EmbedModal';

const DEFAULT_VALUES = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

function App() {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [embedOpen, setEmbedOpen] = useState(false);

  const isLight = theme === 'light';

  function toggleTheme() {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }

  const { initialInvestment, monthlyRevenue, monthlyCosts, period } = values;

  const roi = roiPercent(initialInvestment, monthlyRevenue, monthlyCosts, period);
  const payback = paybackPeriod(initialInvestment, monthlyRevenue, monthlyCosts);
  const netProfit = totalNetProfit(initialInvestment, monthlyRevenue, monthlyCosts, period);
  const chartData = cumulativeCashFlow(initialInvestment, monthlyRevenue, monthlyCosts, period);

  async function handleExportPdf() {
    setPdfLoading(true);
    try {
      await exportToPdf();
    } finally {
      setPdfLoading(false);
    }
  }

  return (
    <div className="app-wrapper" data-theme={theme}>
      <header className="app-header">
        <div className="app-header-inner">
          <span className="app-logo">ROI</span>
          <h1 className="app-title">Business ROI Calculator</h1>
          <div className="header-actions">
            {/* Theme toggle */}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              <span className="theme-toggle-label">{isLight ? 'Light' : 'Dark'}</span>
              <span className={`toggle-track${isLight ? ' is-light' : ''}`}>
                <span className="toggle-thumb">{isLight ? '☀' : '☾'}</span>
              </span>
            </button>

            {/* PDF export */}
            <button
              className="btn-header"
              onClick={handleExportPdf}
              disabled={pdfLoading}
              title="Download PDF report"
            >
              {pdfLoading ? 'Generating...' : 'Download PDF'}
            </button>

            {/* Embed widget */}
            <button
              className="btn-header btn-header--outline"
              onClick={() => setEmbedOpen(true)}
              title="Get embed code"
            >
              Embed
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="two-column">
          <div className="column-left">
            <InputForm values={values} onChange={setValues} />
          </div>
          <div className="column-right" id="export-area">
            <Results roi={roi} payback={payback} netProfit={netProfit} />
            <CashFlowChart data={chartData} theme={theme} />
          </div>
        </div>
      </main>

      {embedOpen && <EmbedModal onClose={() => setEmbedOpen(false)} />}
    </div>
  );
}

export default App;
