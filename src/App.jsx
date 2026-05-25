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

const DEFAULT_VALUES = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

function App() {
  const [values, setValues] = useState(DEFAULT_VALUES);

  const { initialInvestment, monthlyRevenue, monthlyCosts, period } = values;

  const roi = roiPercent(initialInvestment, monthlyRevenue, monthlyCosts, period);
  const payback = paybackPeriod(initialInvestment, monthlyRevenue, monthlyCosts);
  const netProfit = totalNetProfit(initialInvestment, monthlyRevenue, monthlyCosts, period);
  const chartData = cumulativeCashFlow(initialInvestment, monthlyRevenue, monthlyCosts, period);

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="app-header-inner">
          <span className="app-logo">ROI</span>
          <h1 className="app-title">Business ROI Calculator</h1>
        </div>
      </header>

      <main className="app-main">
        <div className="two-column">
          <div className="column-left">
            <InputForm values={values} onChange={setValues} />
          </div>
          <div className="column-right">
            <Results roi={roi} payback={payback} netProfit={netProfit} />
            <CashFlowChart data={chartData} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
