/**
 * All ROI calculation logic — runs entirely in the browser, no server needed.
 */

/**
 * Calculate monthly net profit.
 * @param {number} monthlyRevenue
 * @param {number} monthlyCosts
 * @returns {number}
 */
export function monthlyNetProfit(monthlyRevenue, monthlyCosts) {
  return monthlyRevenue - monthlyCosts;
}

/**
 * Calculate cumulative cash flow for each month from 1 to period.
 * Returns an array of objects: { month, cashFlow }
 * @param {number} initialInvestment
 * @param {number} monthlyRevenue
 * @param {number} monthlyCosts
 * @param {number} period  — 12, 24, or 36
 * @returns {{ month: number, cashFlow: number }[]}
 */
export function cumulativeCashFlow(initialInvestment, monthlyRevenue, monthlyCosts, period) {
  const netProfit = monthlyNetProfit(monthlyRevenue, monthlyCosts);
  const data = [];
  for (let n = 1; n <= period; n++) {
    data.push({
      month: n,
      cashFlow: netProfit * n - initialInvestment,
    });
  }
  return data;
}

/**
 * Calculate payback period in months.
 * Returns a number, or the string "Never" when monthly profit is zero or negative.
 * @param {number} initialInvestment
 * @param {number} monthlyRevenue
 * @param {number} monthlyCosts
 * @returns {number|string}
 */
export function paybackPeriod(initialInvestment, monthlyRevenue, monthlyCosts) {
  const netProfit = monthlyNetProfit(monthlyRevenue, monthlyCosts);
  if (netProfit <= 0) return 'Never';
  return Math.ceil(initialInvestment / netProfit);
}

/**
 * Calculate total net profit over the full period.
 * @param {number} initialInvestment
 * @param {number} monthlyRevenue
 * @param {number} monthlyCosts
 * @param {number} period
 * @returns {number}
 */
export function totalNetProfit(initialInvestment, monthlyRevenue, monthlyCosts, period) {
  const netProfit = monthlyNetProfit(monthlyRevenue, monthlyCosts);
  return netProfit * period - initialInvestment;
}

/**
 * Calculate ROI as a percentage.
 * @param {number} initialInvestment
 * @param {number} monthlyRevenue
 * @param {number} monthlyCosts
 * @param {number} period
 * @returns {number}
 */
export function roiPercent(initialInvestment, monthlyRevenue, monthlyCosts, period) {
  if (initialInvestment === 0) return 0;
  const profit = totalNetProfit(initialInvestment, monthlyRevenue, monthlyCosts, period);
  return (profit / initialInvestment) * 100;
}

/**
 * Format a number with commas and a $ prefix, e.g. $100,000
 * @param {number} value
 * @returns {string}
 */
export function formatCurrency(value) {
  return '$' + Math.round(value).toLocaleString('en-US');
}
