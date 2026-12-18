const numberField = (id, label, value, options = {}) => ({ id, label, value, type: 'number', min: -1_000_000_000_000, max: 1_000_000_000_000, step: 1000, ...options })
const selectField = (id, label, value, options) => ({ id, label, value, type: 'select', options })

const education = (what, useful, how, formula, read, limits) => ({ what, useful, how, formula, read, limits })

export const calculatorGroups = [
  { id: 'growth', title: 'Investing & growth', subtitle: 'Explore how your money may grow over time.' },
  { id: 'cashflow', title: 'Cash flow & rebalancing', subtitle: 'Plan withdrawals, transfers and portfolio changes.' },
  { id: 'goals', title: 'Goals & financial planning', subtitle: 'Turn future milestones into monthly plans.' },
  { id: 'tax-risk', title: 'Tax & investment risk', subtitle: 'Understand tax assumptions and portfolio measures.' },
  { id: 'banking', title: 'Banking & deposits', subtitle: 'Estimate returns from deposits and savings.' },
]

export const calculatorDefinitions = [
  {
    id: 'sip', name: 'SIP Calculator', group: 'growth', icon: '↗', popular: true,
    description: 'Estimate how regular monthly investing can grow over time.',
    fields: [numberField('monthly', 'Monthly investment', 10000, { suffix: '₹ / month', step: 500 }), numberField('rate', 'Expected annual return', 12, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Investment duration', 10, { suffix: 'years', max: 80, step: 1 })],
    learn: education('A Systematic Investment Plan (SIP) invests a fixed amount at regular intervals.', 'It helps you estimate a possible future value from a monthly investing habit.', 'Each monthly contribution is assumed to earn a monthly equivalent of the annual return for the remaining months.', 'FV = P × (((1 + r)^n − 1) / r), where P is monthly investment and r is monthly return.', 'Compare the estimated future value with your contributions to see the assumed growth.', 'Returns are constant in this model. Real market returns fluctuate and SIPs do not guarantee a result.'),
  },
  {
    id: 'step-up-sip', name: 'Step-Up SIP Calculator', group: 'growth', icon: '⌁', popular: true,
    description: 'See how increasing your monthly SIP each year may affect the final corpus.',
    fields: [numberField('monthly', 'Starting monthly SIP', 10000, { suffix: '₹ / month', step: 500 }), numberField('rate', 'Expected annual return', 12, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Investment duration', 15, { suffix: 'years', max: 80, step: 1 }), numberField('stepUp', 'Annual SIP increase', 10, { suffix: '%', max: 100, step: 1 })],
    learn: education('A step-up SIP raises the monthly contribution by a chosen percentage each year.', 'It models a plan where contributions grow as income or savings capacity increases.', 'The first monthly contribution is invested for the first year, then the monthly amount is increased annually.', 'Future value is the sum of every monthly contribution compounded to the end date.', 'Compare the projected corpus with the total amount contributed.', 'The annual increase and investment return are assumptions, not guaranteed outcomes.'),
  },
  {
    id: 'lumpsum', name: 'Lumpsum Calculator', group: 'growth', icon: '₹', popular: true,
    description: 'Project the future value of a one-time investment.',
    fields: [numberField('principal', 'Initial investment', 100000, { suffix: '₹', step: 5000 }), numberField('rate', 'Expected annual return', 12, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Investment duration', 10, { suffix: 'years', max: 80, step: 1 })],
    learn: education('A lumpsum investment places a single amount into an investment at the start.', 'It helps estimate the effect of compounding on a one-time contribution.', 'The principal grows at the assumed annual rate for the full duration.', 'A = P × (1 + r)^t.', 'The difference between maturity value and principal is the estimated growth.', 'The calculator assumes one constant annual return and ignores fees and taxes.'),
  },
  {
    id: 'fund-returns', name: 'Index / Mutual Fund Returns', group: 'growth', icon: '⌖', popular: true,
    description: 'Model an investment using your own return assumption and optional benchmark assumption.',
    fields: [numberField('initial', 'Initial investment', 50000, { suffix: '₹', step: 5000 }), numberField('monthly', 'Monthly contribution', 5000, { suffix: '₹ / month', step: 500 }), numberField('years', 'Investment duration', 5, { suffix: 'years', max: 80, step: 1 }), numberField('rate', 'Your assumed annual return', 10, { suffix: '% p.a.', max: 100, step: 0.1 }), selectField('benchmark', 'Benchmark (assumption only)', 'Nifty 50', [{ value: 'Nifty 50', label: 'Nifty 50' }, { value: 'Sensex', label: 'Sensex' }]), numberField('benchmarkRate', 'Benchmark assumed annual return', 10, { suffix: '% p.a.', max: 100, step: 0.1 })],
    learn: education('This tool projects a mutual fund or index-style investment from a return assumption you enter.', 'It lets you compare two hypothetical assumptions without presenting them as historical performance.', 'A monthly investment and initial amount are compounded at the entered annual rates.', 'Projected value = initial investment × (1+r)^t + future value of monthly contributions.', 'The result is a scenario based on your assumptions; the benchmark figure is not actual index data.', 'No historical index/fund data is connected. Absolute return, estimated annualized return and assumption-only benchmark are shown; rolling returns require dated historical data and are not fabricated here.'),
  },
  {
    id: 'compound-interest', name: 'Compound Interest Calculator', group: 'growth', icon: '⟳', popular: false,
    description: 'Calculate interest-on-interest with your chosen compounding frequency.',
    fields: [numberField('principal', 'Principal amount', 100000, { suffix: '₹', step: 5000 }), numberField('rate', 'Annual interest rate', 8, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Duration', 5, { suffix: 'years', max: 80, step: 1 }), selectField('frequency', 'Compounding frequency', '4', [{ value: '1', label: 'Annually' }, { value: '2', label: 'Half-yearly' }, { value: '4', label: 'Quarterly' }, { value: '12', label: 'Monthly' }])],
    learn: education('Compound interest adds earned interest back to the balance, so later interest can earn interest too.', 'It helps compare how compounding frequency changes a deposit or investment estimate.', 'The annual rate is divided by the number of compounding periods, then applied each period.', 'A = P × (1 + r/m)^(m×t).', 'The maturity amount includes principal and estimated compound interest.', 'Assumes the quoted rate stays unchanged and no tax, fee or withdrawal is applied.'),
  },
  {
    id: 'swp', name: 'SWP Calculator', group: 'cashflow', icon: '⇢', popular: true,
    description: 'Estimate how regular withdrawals affect an investment corpus.',
    fields: [numberField('corpus', 'Starting investment corpus', 2000000, { suffix: '₹', step: 10000 }), numberField('withdrawal', 'Withdrawal amount', 20000, { suffix: '₹ / period', step: 1000 }), selectField('frequency', 'Withdrawal frequency', '1', [{ value: '1', label: 'Monthly' }, { value: '3', label: 'Quarterly' }, { value: '12', label: 'Annually' }]), numberField('rate', 'Expected annual return', 8, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Chosen duration', 20, { suffix: 'years', max: 80, step: 1 }), selectField('mode', 'Calculation mode', 'withdrawal', [{ value: 'withdrawal', label: 'Estimate corpus duration' }, { value: 'sustainable', label: 'Find sustainable withdrawal' }])],
    learn: education('A Systematic Withdrawal Plan (SWP) withdraws a regular amount from an invested corpus.', 'It helps illustrate how withdrawals and assumed growth interact over time.', 'The model credits growth monthly, then pays out at the selected monthly, quarterly or annual interval until the balance is depleted or the duration ends.', 'Each month balance compounds at an equivalent monthly rate; the selected withdrawal is deducted at each payout date.', 'A longer-lasting corpus or positive ending balance means the assumptions leave funds remaining.', 'Returns are steady in this model. Actual returns are uneven and sequence risk matters.'),
  },
  {
    id: 'stp', name: 'STP Calculator', group: 'cashflow', icon: '⇄', popular: false,
    description: 'Model monthly transfers from a source fund into a destination fund.',
    fields: [numberField('corpus', 'Initial source fund', 1000000, { suffix: '₹', step: 10000 }), numberField('transfer', 'Monthly transfer', 25000, { suffix: '₹ / month', step: 1000 }), numberField('sourceRate', 'Source fund expected return', 6, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('destinationRate', 'Destination fund expected return', 10, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Transfer duration', 3, { suffix: 'years', max: 80, step: 1 })],
    learn: education('A Systematic Transfer Plan (STP) moves money periodically from one investment to another.', 'It can help visualize a gradual transition between investments.', 'Each month, source and destination balances grow at their separate assumed rates; then the selected amount moves from source to destination.', 'Combined value = source balance + destination balance after monthly growth and transfer.', 'Transferred amount is total actually moved; final source and destination balances show the modeled split.', 'Rates are smooth assumptions. Tax, exit loads, fees, settlement timing and market volatility are not modeled.'),
  },
  {
    id: 'goal-sip', name: 'Goal-Based / Target SIP', group: 'goals', icon: '◎', popular: true,
    description: 'Estimate the monthly investment needed to work toward a future goal.',
    fields: [selectField('goal', 'Choose a goal', 'Custom goal', [{ value: 'House', label: 'Buying a house' }, { value: 'Car', label: 'Buying a car' }, { value: 'Education', label: 'Higher education' }, { value: 'Marriage', label: 'Marriage' }, { value: 'Vacation', label: 'Vacation' }, { value: 'Retirement', label: 'Retirement' }, { value: 'Emergency fund', label: 'Emergency fund' }, { value: 'Custom goal', label: 'Custom financial goal' }]), numberField('target', 'Target amount', 2500000, { suffix: '₹', step: 50000 }), numberField('current', 'Current savings for goal', 200000, { suffix: '₹', step: 10000 }), numberField('rate', 'Expected annual return', 10, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Time to goal', 10, { suffix: 'years', max: 80, step: 1 })],
    learn: education('A target SIP estimates regular contributions needed to reach a selected future amount.', 'It turns a long-term goal into an estimated monthly saving amount.', 'Current savings grow first; the remaining target is converted into a monthly contribution using the entered rate and duration.', 'Required SIP = remaining future target × r / ((1+r)^n − 1).', 'The result is a monthly contribution estimate. A lumpsum equivalent is also shown.', 'The target is treated as a future nominal amount. Increase it separately if you need to account for inflation.'),
  },
  {
    id: 'cost-of-delay', name: 'Cost of Delay Calculator', group: 'goals', icon: '⌛', popular: true,
    description: 'Compare starting a monthly investment now with starting it later.',
    fields: [numberField('monthly', 'Monthly SIP amount', 10000, { suffix: '₹ / month', step: 500 }), numberField('rate', 'Expected annual return', 12, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Total investment horizon', 25, { suffix: 'years', max: 80, step: 1 }), numberField('delay', 'Delay before starting', 5, { suffix: 'years', max: 79, step: 1 })],
    learn: education('This calculator compares investing the same monthly amount now versus after a delay.', 'It makes the effect of lost contribution time and compounding easier to see.', 'The delayed case invests for the total horizon minus the delay. A second estimate solves for the monthly amount needed later to match the early-start corpus.', 'SIP future value = monthly contribution × (((1+r)^n − 1) / r).', 'The difference is an illustrative opportunity-cost estimate under the same return assumption.', 'It assumes steady returns and that the early investor can contribute throughout the full period.'),
  },
  {
    id: 'inflation', name: 'Inflation Calculator', group: 'goals', icon: '↗', popular: false,
    description: 'Understand how inflation may change future costs and purchasing power.',
    fields: [numberField('amount', 'Amount to evaluate', 100000, { suffix: '₹', step: 5000 }), numberField('rate', 'Annual inflation rate', 6, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Number of years', 10, { suffix: 'years', max: 200, step: 1 }), selectField('mode', 'Question', 'future', [{ value: 'future', label: 'What will today’s cost become?' }, { value: 'purchasing', label: 'What will future money buy today?' }])],
    learn: education('Inflation describes how the general price level can rise over time.', 'It helps estimate how much a future goal may cost or what a future amount may buy in today’s terms.', 'The amount is compounded by the annual inflation assumption, or discounted by it for present purchasing power.', 'Future cost = current cost × (1 + inflation)^years.', 'A higher future cost means more money may be needed to buy the same item.', 'Inflation varies by goods, location and time; this is a single-rate illustration, not a forecast.'),
  },
  {
    id: 'asset-allocation', name: 'Asset Allocation Calculator', group: 'goals', icon: '◉', popular: false,
    description: 'Translate example portfolio percentages into rupee allocations.',
    fields: [numberField('total', 'Total investment amount', 1000000, { suffix: '₹', step: 10000 }), selectField('profile', 'Example profile', 'Moderate', [{ value: 'Custom', label: 'Custom' }, { value: 'Conservative', label: 'Conservative example' }, { value: 'Moderate', label: 'Moderate example' }, { value: 'Aggressive', label: 'Aggressive example' }]), numberField('equity', 'Equity allocation', 50, { suffix: '%', max: 100, step: 1 }), numberField('debt', 'Debt allocation', 30, { suffix: '%', max: 100, step: 1 }), numberField('gold', 'Gold allocation', 10, { suffix: '%', max: 100, step: 1 }), numberField('cash', 'Cash allocation', 5, { suffix: '%', max: 100, step: 1 }), numberField('other', 'Other assets allocation', 5, { suffix: '%', max: 100, step: 1 }), numberField('currentEquity', 'Current equity allocation (optional)', 50, { suffix: '%', max: 100, step: 1, optional: true }), numberField('currentDebt', 'Current debt allocation (optional)', 30, { suffix: '%', max: 100, step: 1, optional: true }), numberField('currentGold', 'Current gold allocation (optional)', 10, { suffix: '%', max: 100, step: 1, optional: true }), numberField('currentCash', 'Current cash allocation (optional)', 5, { suffix: '%', max: 100, step: 1, optional: true }), numberField('currentOther', 'Current other allocation (optional)', 5, { suffix: '%', max: 100, step: 1, optional: true })],
    learn: education('Asset allocation divides a portfolio among types of assets such as equity, debt, gold and cash.', 'It helps show what target percentages mean in rupee amounts.', 'The total is multiplied by each target percentage. Example profiles only prefill educational allocations.', 'Asset amount = total portfolio × target percentage.', 'Percentages must total 100%. Differences compare the current equity and debt entries with the target.', 'Profiles are educational examples, not personal advice. Allocation does not ensure a profit or prevent loss.'),
  },
  {
    id: 'savings', name: 'Savings Calculator', group: 'goals', icon: '▤', popular: false,
    description: 'Estimate a savings balance from an initial amount and monthly additions.',
    fields: [numberField('initial', 'Initial savings', 50000, { suffix: '₹', step: 5000 }), numberField('monthly', 'Monthly savings', 10000, { suffix: '₹ / month', step: 500 }), numberField('rate', 'Expected annual interest rate', 4, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Savings duration', 5, { suffix: 'years', max: 80, step: 1 })],
    learn: education('A savings calculator estimates a balance built from current savings and regular monthly deposits.', 'It can help plan a short-term cash goal or compare saving rates.', 'Initial savings and each monthly deposit earn the entered monthly-equivalent rate.', 'Final balance = growth of initial savings + future value of monthly deposits.', 'Interest is the difference between final balance and total contributions.', 'Rates and deposit timing are assumed constant; bank fees, tax and rate changes are not included.'),
  },
  {
    id: 'elss', name: 'ELSS Calculator', group: 'tax-risk', icon: '▣', popular: false,
    description: 'Model an ELSS investment and optional tax-saving estimate under configurable assumptions.',
    fields: [numberField('amount', 'Investment amount', 100000, { suffix: '₹', step: 5000 }), numberField('rate', 'Expected annual return', 12, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Investment duration', 5, { suffix: 'years', max: 80, step: 1 }), selectField('regime', 'Tax regime assumption', 'old', [{ value: 'old', label: 'Old regime (possible eligible deduction)' }, { value: 'new', label: 'New regime (no 80C benefit assumed)' }]), numberField('existing80c', 'Other eligible 80C investments', 50000, { suffix: '₹', step: 5000 }), numberField('cap', 'Configurable 80C limit assumption', 150000, { suffix: '₹', step: 5000 }), numberField('taxRate', 'Illustrative marginal tax rate', 20, { suffix: '%', max: 100, step: 1 })],
    learn: education('ELSS is an equity-linked mutual fund category that may qualify for tax deductions in eligible cases.', 'This tool separates investment growth from a configurable estimate of possible tax benefit.', 'Growth is projected from the assumed return. Potential deduction is limited by the user-entered cap less other eligible investments.', 'Potential tax benefit ≈ eligible deduction × illustrative marginal tax rate.', 'Tax benefit is zero under the new-regime assumption here; an eligible old-regime assumption may show an estimate.', 'Eligibility, tax rules, limits and rates depend on the relevant tax year and individual facts. This tool uses configurable assumptions and is not tax advice. ELSS units generally have a statutory lock-in; verify current rules.'),
  },
  {
    id: 'cagr', name: 'CAGR Calculator', group: 'tax-risk', icon: '∿', popular: false,
    description: 'Calculate the annualized compound growth rate between two values.',
    fields: [numberField('initial', 'Initial value', 100000, { suffix: '₹', step: 5000 }), numberField('final', 'Final value', 175000, { suffix: '₹', step: 5000 }), numberField('years', 'Investment duration', 5, { suffix: 'years', max: 80, step: 0.1, min: 0.01 })],
    learn: education('CAGR is the smoothed annual rate that links an initial value to a final value over time.', 'It helps compare growth rates across investments with different durations.', 'It finds the single annual compound rate that would produce the observed change.', 'CAGR = (final value / initial value)^(1 / years) − 1.', 'A positive CAGR means the ending value is above the starting value over the period.', 'CAGR smooths volatility and does not describe the path taken or investment cash flows.'),
  },
  {
    id: 'alpha', name: 'Alpha Calculator', group: 'tax-risk', icon: 'α', popular: false,
    description: 'Estimate Jensen’s alpha relative to a benchmark and risk-free rate.',
    fields: [numberField('portfolio', 'Portfolio return', 14, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('benchmark', 'Benchmark return', 10, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('riskFree', 'Risk-free rate', 4, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('beta', 'Portfolio beta', 1, { min: -10, max: 10, step: 0.1 })],
    learn: education('Alpha estimates a portfolio return above or below a CAPM-predicted return.', 'It provides one way to discuss risk-adjusted performance versus a benchmark.', 'The model adjusts the benchmark premium over the risk-free rate by portfolio beta.', 'Jensen alpha = Rp − [Rf + β × (Rm − Rf)].', 'Positive alpha is above the model estimate; negative alpha is below it.', 'Results depend on the selected time period, benchmark and beta estimate; alpha does not prove skill or predict future results.'),
  },
  {
    id: 'sharpe', name: 'Sharpe Ratio Calculator', group: 'tax-risk', icon: 'σ', popular: false,
    description: 'Compare excess portfolio return with total volatility.',
    fields: [numberField('portfolio', 'Portfolio return', 12, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('riskFree', 'Risk-free rate', 4, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('deviation', 'Portfolio standard deviation', 15, { suffix: '%', min: 0, max: 500, step: 0.1 })],
    learn: education('The Sharpe ratio measures excess return per unit of total volatility.', 'It offers a common way to compare return and variability together.', 'Subtract the risk-free return from portfolio return and divide by standard deviation.', 'Sharpe ratio = (Rp − Rf) / σp.', 'Higher positive values indicate more excess return per unit of measured volatility in the chosen period.', 'The ratio is sensitive to time period, return frequency and volatility assumptions; it may not describe downside risk well.'),
  },
  {
    id: 'sortino', name: 'Sortino Ratio Calculator', group: 'tax-risk', icon: '▽', popular: false,
    description: 'Compare excess return with downside deviation.',
    fields: [numberField('portfolio', 'Portfolio return', 12, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('riskFree', 'Minimum acceptable / risk-free rate', 4, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('downside', 'Downside deviation', 10, { suffix: '%', min: 0, max: 500, step: 0.1 })],
    learn: education('The Sortino ratio measures excess return relative to downside variability.', 'It focuses on negative variation below a chosen threshold rather than all volatility.', 'Subtract the threshold return from portfolio return and divide by downside deviation.', 'Sortino ratio = (Rp − target return) / downside deviation.', 'A higher positive value means more excess return per unit of downside deviation for these inputs.', 'Downside deviation definitions vary. It depends on data window and threshold and should not be used alone.'),
  },
  {
    id: 'treynor', name: 'Treynor Ratio Calculator', group: 'tax-risk', icon: 'β', popular: false,
    description: 'Measure excess return per unit of systematic market risk.',
    fields: [numberField('portfolio', 'Portfolio return', 12, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('riskFree', 'Risk-free rate', 4, { suffix: '%', min: -100, max: 100, step: 0.1 }), numberField('beta', 'Portfolio beta', 1.1, { min: -10, max: 10, step: 0.1 })],
    learn: education('The Treynor ratio measures excess return per unit of portfolio beta.', 'It can help compare diversified portfolios relative to systematic market risk.', 'Subtract the risk-free rate and divide by beta.', 'Treynor ratio = (Rp − Rf) / βp.', 'A higher positive ratio indicates more excess return per beta unit for the selected inputs.', 'It assumes beta is meaningful and is less useful for portfolios that are not diversified; beta may change over time.'),
  },
  {
    id: 'scenarios', name: 'Return Scenario Comparison', group: 'tax-risk', icon: '◫', popular: false,
    description: 'Compare conservative, base and optimistic return assumptions side by side.',
    fields: [numberField('monthly', 'Monthly investment', 10000, { suffix: '₹ / month', step: 500 }), numberField('years', 'Investment duration', 10, { suffix: 'years', max: 80, step: 1 }), numberField('conservative', 'Conservative return assumption', 6, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('base', 'Base return assumption', 10, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('optimistic', 'Optimistic return assumption', 14, { suffix: '% p.a.', max: 100, step: 0.1 })],
    learn: education('Scenario analysis compares possible outcomes under different assumed return rates.', 'It helps show how sensitive an estimate is to the return assumption.', 'The same SIP formula is run three times using the conservative, base and optimistic rates.', 'Each scenario uses FV = P × (((1+r)^n − 1) / r).', 'Treat these as illustrative ranges, not forecasts or confidence intervals.', 'The scenario labels do not imply likelihood. Actual market outcomes may fall outside them.'),
  },
  {
    id: 'fd', name: 'Fixed Deposit Calculator', group: 'banking', icon: '▦', popular: false,
    description: 'Estimate fixed deposit maturity and interest using a compounding schedule.',
    fields: [numberField('principal', 'Deposit amount', 200000, { suffix: '₹', step: 5000 }), numberField('rate', 'Annual interest rate', 7, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Tenure', 3, { suffix: 'years', max: 80, step: 0.5 }), selectField('frequency', 'Compounding frequency', '4', [{ value: '1', label: 'Annually' }, { value: '2', label: 'Half-yearly' }, { value: '4', label: 'Quarterly' }, { value: '12', label: 'Monthly' }])],
    learn: education('A fixed deposit places a lump sum with a bank for a chosen tenure and rate.', 'It estimates maturity value and interest under a selected compounding frequency.', 'The entered annual rate is compounded at the selected number of periods per year.', 'Maturity = P × (1 + r/m)^(m×t).', 'Interest earned is maturity value minus the original deposit.', 'Actual FD rates, payout options, premature withdrawal terms and taxes depend on the institution and customer.'),
  },
  {
    id: 'rd', name: 'Recurring Deposit Calculator', group: 'banking', icon: '↻', popular: false,
    description: 'Estimate a recurring deposit using a transparent monthly-compounding assumption.',
    fields: [numberField('monthly', 'Monthly deposit', 5000, { suffix: '₹ / month', step: 500 }), numberField('rate', 'Annual interest rate', 6.5, { suffix: '% p.a.', max: 100, step: 0.1 }), numberField('years', 'Tenure', 2, { suffix: 'years', max: 80, step: 0.5 })],
    learn: education('A recurring deposit builds savings through regular monthly deposits.', 'It estimates the total value at maturity under a stated interest assumption.', 'Each end-of-month deposit grows for the remaining months at the annual rate converted to a monthly rate.', 'Maturity = sum of each deposit × (1 + annual rate/12)^(months remaining).', 'Maturity minus total deposits is estimated interest.', 'This uses monthly compounding as a transparent approximation. Bank RD formulas may compound quarterly and can differ.'),
  },
]

const finite = (value, label) => {
  const n = Number(value)
  if (!Number.isFinite(n)) throw new Error(`${label} must be a valid number.`)
  return n
}
const safeResult = (value) => {
  if (!Number.isFinite(value) || Math.abs(value) > 1e100) throw new Error('The result is outside the supported calculation range. Try smaller values.')
  return value
}
const positive = (v, label, allowZero = false) => {
  if (allowZero ? v < 0 : v <= 0) throw new Error(`${label} must be ${allowZero ? 'zero or greater' : 'greater than zero'}.`)
}
const months = (years) => Math.max(0, Math.round(years * 12))
const monthlyRate = (annual) => Math.pow(1 + annual / 100, 1 / 12) - 1
const sipValue = (payment, rate, periods) => rate === 0 ? payment * periods : payment * ((Math.pow(1 + rate, periods) - 1) / rate)
const lumpValue = (principal, rate, years) => principal * Math.pow(1 + rate, years)
const compoundSeries = (principal, annualPercent, duration, frequency) => principal * Math.pow(1 + annualPercent / 100 / frequency, frequency * duration)
const result = (items, chart = [], interpretation = '') => ({ items: items.map((item) => ({ ...item, value: item.format === 'text' ? item.value : safeResult(item.value) })), chart: chart.map((item) => ({ ...item, value: safeResult(item.value) })), interpretation })

export function calculate(id, raw) {
  const v = (key, label = key) => finite(raw[key], label)
  const years = (max = 80) => {
    const t = v('years', 'Duration'); positive(t, 'Duration'); if (t < 1 / 12) throw new Error('Duration must be at least one month.'); if (t > max) throw new Error(`Duration must be ${max} years or less.`); return t
  }
  const rate = (key = 'rate', label = 'Annual return') => {
    const x = v(key, label); if (x < -99.9 || x > 100) throw new Error(`${label} must be between −99.9% and 100%.`); return x
  }
  const amount = (key, label, allowZero = false) => { const x = v(key, label); positive(x, label, allowZero); if (x > 1e12) throw new Error(`${label} must not exceed ₹1,00,00,00,00,000.`); return x }
  const monthlyFund = (monthly, annual, count) => sipValue(monthly, monthlyRate(annual), count)

  switch (id) {
    case 'sip': {
      const p = amount('monthly', 'Monthly investment'), r = rate(), t = years(), invested = p * months(t), maturity = monthlyFund(p, r, months(t)), gain = maturity - invested
      return result([{ label: 'Total invested', value: invested, format: 'currency' }, { label: 'Estimated returns', value: gain, format: 'currency' }, { label: 'Estimated maturity value', value: maturity, format: 'currency', emphasis: true }], [{ label: 'Invested', value: invested }, { label: 'Estimated growth', value: gain }], `At the entered ${r}% annual return assumption, a ₹${p.toLocaleString('en-IN')} monthly SIP may grow to the estimated maturity value.`)
    }
    case 'step-up-sip': {
      const initial = amount('monthly', 'Starting SIP'), r = rate(), t = years(), step = v('stepUp', 'Annual increase'); if (step < 0 || step > 100) throw new Error('Annual increase must be between 0% and 100%.')
      const mr = monthlyRate(r), count = months(t); let balance = 0, invested = 0, contribution = initial, yearly = []
      for (let m = 1; m <= count; m++) { if ((m - 1) % 12 === 0 && m > 1) contribution *= 1 + step / 100; balance = balance * (1 + mr) + contribution; invested += contribution; if (m % 12 === 0 || m === count) yearly.push({ label: `Year ${Math.ceil(m / 12)}`, value: balance }) }
      const finalContribution = initial * Math.pow(1 + step / 100, Math.max(0, Math.ceil(t) - 1))
      return result([{ label: 'Total invested', value: invested, format: 'currency' }, { label: 'First monthly SIP', value: initial, format: 'currency' }, { label: 'Final monthly SIP', value: finalContribution, format: 'currency' }, { label: 'Estimated returns', value: balance - invested, format: 'currency' }, { label: 'Estimated final corpus', value: balance, format: 'currency', emphasis: true }], yearly, `Increasing the monthly contribution by ${step}% each year raises the estimated corpus compared with keeping the first SIP amount unchanged.`)
    }
    case 'lumpsum': {
      const p = amount('principal', 'Initial investment'), r = rate(), t = years(), maturity = lumpValue(p, r / 100, t)
      return result([{ label: 'Invested amount', value: p, format: 'currency' }, { label: 'Estimated profit', value: maturity - p, format: 'currency' }, { label: 'Future value', value: maturity, format: 'currency', emphasis: true }], [{ label: 'Invested', value: p }, { label: 'Estimated growth', value: maturity - p }], `A one-time ₹${p.toLocaleString('en-IN')} investment compounds for ${t} years at the assumed rate.`)
    }
    case 'fund-returns': {
      const initial = amount('initial', 'Initial investment', true), monthly = amount('monthly', 'Monthly contribution', true), t = years(), r = rate(), br = rate('benchmarkRate', 'Benchmark assumed return'), n = months(t)
      if (initial + monthly === 0) throw new Error('Enter an initial investment or monthly contribution greater than zero.')
      const value = initial * lumpValue(1, r / 100, t) + monthlyFund(monthly, r, n), invested = initial + monthly * n, benchmarkValue = initial * lumpValue(1, br / 100, t) + monthlyFund(monthly, br, n)
      const abs = invested ? (value / invested - 1) * 100 : 0, annualized = t > 0 ? (Math.pow(value / Math.max(invested, 1), 1 / t) - 1) * 100 : 0
      return result([{ label: 'Total contributions', value: invested, format: 'currency' }, { label: 'Estimated absolute return', value: abs, format: 'percent' }, { label: 'Estimated annualized return*', value: annualized, format: 'percent' }, { label: 'Projected value', value, format: 'currency', emphasis: true }, { label: `${raw.benchmark} assumption value`, value: benchmarkValue, format: 'currency' }], [{ label: 'Your assumption', value }, { label: `${raw.benchmark} assumption`, value: benchmarkValue }], '*Annualized return here is a simplified projection against total contributions, not a cash-flow IRR. The benchmark is an assumption entered above; no actual index data is used.')
    }
    case 'compound-interest': case 'fd': {
      const p = amount('principal', 'Principal'), r = rate(), t = years(), f = v('frequency', 'Compounding frequency'); if (![1, 2, 4, 12].includes(f)) throw new Error('Select a supported compounding frequency.')
      const maturity = compoundSeries(p, r, t, f)
      const chart = id === 'compound-interest' ? Array.from({ length: 6 }, (_, index) => { const pointYear = t * index / 5; return { label: pointYear === 0 ? 'Start' : `${pointYear.toLocaleString('en-IN', { maximumFractionDigits: 1 })}y`, value: compoundSeries(p, r, pointYear, f) } }) : [{ label: 'Deposit', value: p }, { label: 'Interest', value: maturity - p }]
      return result([{ label: 'Principal / deposit', value: p, format: 'currency' }, { label: 'Interest earned', value: maturity - p, format: 'currency' }, { label: 'Maturity amount', value: maturity, format: 'currency', emphasis: true }], chart, `Interest is compounded ${f} time${f === 1 ? '' : 's'} per year at the entered rate.`)
    }
    case 'swp': {
      const initial = amount('corpus', 'Starting corpus'), r = rate(), t = years(), n = months(t), frequency = Number(raw.frequency); if (![1, 3, 12].includes(frequency)) throw new Error('Choose monthly, quarterly or annual withdrawals.')
      let withdrawal = amount('withdrawal', 'Withdrawal amount', true)
      const simulate = (w) => { let balance = initial, withdrawn = 0, lastMonth = n; const points = []; for (let i = 1; i <= n; i++) { balance *= 1 + monthlyRate(r); if (i % frequency === 0) { const taken = Math.min(balance, w); balance -= taken; withdrawn += taken } if (i % 12 === 0 || i === n) points.push({ label: `${Math.ceil(i / 12)}y`, value: balance }); if (balance <= 0.005) { lastMonth = i; break } } return { balance, withdrawn, lastMonth, points } }
      if (raw.mode === 'sustainable') { let lo = 0, hi = initial; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (simulate(mid).lastMonth >= n && simulate(mid).balance >= 0) lo = mid; else hi = mid } withdrawal = lo }
      if (raw.mode === 'sustainable' && withdrawal <= 0) throw new Error('The sustainable monthly withdrawal rounds to zero for these inputs.')
      const sim = simulate(withdrawal)
      const frequencyName = frequency === 1 ? 'month' : frequency === 3 ? 'quarter' : 'year'
      return result([{ label: `Withdrawal per ${frequencyName}`, value: withdrawal, format: 'currency' }, { label: 'Total withdrawals', value: sim.withdrawn, format: 'currency' }, { label: 'Estimated remaining corpus', value: sim.balance, format: 'currency', emphasis: true }, { label: 'Corpus duration', value: `${Math.floor(sim.lastMonth / 12)} years ${sim.lastMonth % 12} months`, format: 'text' }], sim.points, raw.mode === 'sustainable' ? `This is the maximum modeled withdrawal per ${frequencyName} for the selected period, with the balance reaching approximately zero by the end.` : `At this withdrawal amount and return assumption, the modeled corpus lasts about ${Math.floor(sim.lastMonth / 12)} years and ${sim.lastMonth % 12} months.`)
    }
    case 'stp': {
      const initial = amount('corpus', 'Initial source fund'), transfer = amount('transfer', 'Monthly transfer', true), sr = rate('sourceRate', 'Source fund return'), dr = rate('destinationRate', 'Destination fund return'), t = years(), n = months(t); let source = initial, destination = 0, moved = 0, points = []
      for (let m = 1; m <= n; m++) { source *= 1 + monthlyRate(sr); destination *= 1 + monthlyRate(dr); const amountMoved = Math.min(source, transfer); source -= amountMoved; destination += amountMoved; moved += amountMoved; if (m % 12 === 0 || m === n) points.push({ label: `${Math.ceil(m / 12)}y`, value: source + destination }) }
      return result([{ label: 'Total transferred', value: moved, format: 'currency' }, { label: 'Remaining source balance', value: source, format: 'currency' }, { label: 'Destination balance', value: destination, format: 'currency' }, { label: 'Combined estimated value', value: source + destination, format: 'currency', emphasis: true }], points, 'Source and destination grow at separate constant monthly-equivalent rates. Each transfer is capped at the source balance.')
    }
    case 'goal-sip': {
      const target = amount('target', 'Target amount'), current = amount('current', 'Current savings', true), r = rate(), t = years(), n = months(t), mr = monthlyRate(r), grown = current * Math.pow(1 + mr, n), gap = Math.max(0, target - grown), pmt = gap === 0 ? 0 : (mr === 0 ? gap / n : gap * mr / (Math.pow(1 + mr, n) - 1)), lump = gap / Math.pow(1 + mr, n)
      return result([{ label: 'Selected goal', value: String(raw.goal), format: 'text' }, { label: 'Required monthly SIP', value: pmt, format: 'currency', emphasis: true }, { label: 'Required lumpsum today', value: lump, format: 'currency' }, { label: 'Target amount', value: target, format: 'currency' }, { label: 'Current savings future value', value: grown, format: 'currency' }], [{ label: 'Current savings growth', value: grown }, { label: 'Remaining goal gap', value: gap }], gap === 0 ? 'Your current savings alone are projected to reach or exceed the target under these assumptions.' : `To target ${String(raw.goal)}, the model estimates a monthly contribution of ${Math.round(pmt).toLocaleString('en-IN')} rupees.`)
    }
    case 'cost-of-delay': {
      const p = amount('monthly', 'Monthly SIP'), r = rate(), t = years(), delay = v('delay', 'Delay'); if (delay < 0 || delay >= t) throw new Error('Delay must be at least zero and shorter than the total horizon.')
      const n = months(t), lateN = months(t - delay), early = monthlyFund(p, r, n), late = monthlyFund(p, r, lateN), mr = monthlyRate(r), needed = mr === 0 ? early / lateN : early * mr / (Math.pow(1 + mr, lateN) - 1)
      return result([{ label: 'Start today corpus', value: early, format: 'currency', emphasis: true }, { label: 'Start after delay corpus', value: late, format: 'currency' }, { label: 'Estimated cost of delay', value: early - late, format: 'currency' }, { label: 'Monthly SIP after delay to match', value: needed, format: 'currency' }], [{ label: 'Start today', value: early }, { label: 'Start later', value: late }], `Under the entered rate, waiting ${delay} year${delay === 1 ? '' : 's'} reduces the modeled corpus by the difference shown.`)
    }
    case 'inflation': {
      const a = amount('amount', 'Amount'), r = rate('rate', 'Inflation rate'), t = years(200), future = a * Math.pow(1 + r / 100, t), present = a / Math.pow(1 + r / 100, t)
      return raw.mode === 'purchasing' ? result([{ label: 'Future amount entered', value: a, format: 'currency' }, { label: 'Estimated purchasing power today', value: present, format: 'currency', emphasis: true }], [{ label: 'Future amount', value: a }, { label: 'Today’s purchasing power', value: present }], 'This discounts the future amount by the entered inflation assumption to estimate equivalent purchasing power today.') : result([{ label: 'Current amount', value: a, format: 'currency' }, { label: 'Estimated future cost', value: future, format: 'currency', emphasis: true }, { label: 'Increase from inflation', value: future - a, format: 'currency' }], [{ label: 'Today', value: a }, { label: 'Future cost', value: future }], `At ${r}% annual inflation, the same item may cost approximately the estimated future cost after ${t} years.`)
    }
    case 'asset-allocation': {
      const total = amount('total', 'Total investment'), keys = ['equity', 'debt', 'gold', 'cash', 'other'], labels = ['Equity', 'Debt', 'Gold', 'Cash', 'Other assets'], values = keys.map((key, i) => ({ label: labels[i], percent: v(key, `${labels[i]} allocation`) })), sum = values.reduce((s, x) => s + x.percent, 0)
      if (values.some((x) => x.percent < 0 || x.percent > 100) || Math.abs(sum - 100) > 0.01) throw new Error(`Target allocation percentages must total 100% (currently ${sum}%).`)
      const currentKeys = ['currentEquity', 'currentDebt', 'currentGold', 'currentCash', 'currentOther'], current = currentKeys.map((key, i) => v(key, `${labels[i]} current allocation`)); if (current.some((x) => x < 0 || x > 100) || current.reduce((s, x) => s + x, 0) > 100) throw new Error('Current allocation percentages must be non-negative and total no more than 100%.')
      const colors = ['#527c5d', '#7594ad', '#d8ae62', '#82a89b', '#a18db6'], gradient = []; let start = 0
      const allocation = values.map((x, i) => { const amountValue = total * x.percent / 100; gradient.push(`${colors[i]} ${start}% ${start + x.percent}%`); start += x.percent; return { label: `${x.label} (${x.percent}%)`, value: amountValue, format: 'currency' } })
      values.forEach((item, i) => allocation.push({ label: `Target less current ${item.label.toLowerCase()}`, value: item.percent - current[i], format: 'percent' }))
      return { ...result(allocation, [], `The ${raw.profile} profile is an educational example only; confirm that all five target allocations add up to 100%.`), allocation: values, colors, gradient: `conic-gradient(${gradient.join(', ')})` }
    }
    case 'savings': {
      const initial = amount('initial', 'Initial savings', true), monthly = amount('monthly', 'Monthly savings', true), r = rate('rate', 'Interest rate'), t = years(), n = months(t); if (initial + monthly === 0) throw new Error('Enter initial savings or a monthly contribution greater than zero.')
      const total = initial + monthly * n, final = initial * Math.pow(1 + monthlyRate(r), n) + monthlyFund(monthly, r, n)
      return result([{ label: 'Total contributions', value: total, format: 'currency' }, { label: 'Estimated interest', value: final - total, format: 'currency' }, { label: 'Final savings balance', value: final, format: 'currency', emphasis: true }], [{ label: 'Contributions', value: total }, { label: 'Interest', value: final - total }], 'Monthly deposits are assumed at the end of each month and grow at the entered monthly-equivalent rate.')
    }
    case 'elss': {
      const p = amount('amount', 'Investment amount'), r = rate(), t = years(), current = amount('existing80c', 'Other 80C investments', true), cap = amount('cap', 'Configurable 80C limit', true), tax = v('taxRate', 'Illustrative tax rate'); if (tax < 0 || tax > 100) throw new Error('Illustrative tax rate must be between 0% and 100%.')
      const maturity = lumpValue(p, r / 100, t), deduction = raw.regime === 'old' ? Math.min(p, Math.max(0, cap - current)) : 0, benefit = deduction * tax / 100
      return result([{ label: 'Estimated investment value', value: maturity, format: 'currency', emphasis: true }, { label: 'Estimated investment growth', value: maturity - p, format: 'currency' }, { label: 'Potential deduction assumption', value: deduction, format: 'currency' }, { label: 'Illustrative tax benefit', value: benefit, format: 'currency' }], [{ label: 'Investment', value: p }, { label: 'Growth', value: maturity - p }], `Tax estimate uses the ${raw.regime === 'old' ? 'old' : 'new'} regime selection, your configurable ₹${cap.toLocaleString('en-IN')} deduction cap, other eligible investments and illustrative ${tax}% rate. Verify eligibility and current-year law.`)
    }
    case 'cagr': {
      const initial = amount('initial', 'Initial value'), final = amount('final', 'Final value', true), t = v('years', 'Duration'); positive(t, 'Duration'); if (t > 80) throw new Error('Duration must be 80 years or less.')
      const cagr = final === 0 ? -100 : (Math.pow(final / initial, 1 / t) - 1) * 100
      return result([{ label: 'Annualized compound growth rate', value: cagr, format: 'percent', emphasis: true }, { label: 'Total change', value: (final / initial - 1) * 100, format: 'percent' }, { label: 'Value change', value: final - initial, format: 'currency' }], [{ label: 'Initial value', value: initial }, { label: 'Final value', value: final }], `The initial value would need to grow at approximately ${cagr.toFixed(2)}% per year, compounded, to reach the final value.`)
    }
    case 'alpha': {
      const rp = v('portfolio', 'Portfolio return'), rm = v('benchmark', 'Benchmark return'), rf = v('riskFree', 'Risk-free rate'), beta = v('beta', 'Beta'); if ([rp, rm, rf].some((x) => x < -100 || x > 100) || Math.abs(beta) > 10) throw new Error('Check that returns are between −100% and 100%, and beta between −10 and 10.')
      const alpha = rp - (rf + beta * (rm - rf))
      return result([{ label: 'Jensen’s alpha', value: alpha, format: 'percent', emphasis: true }, { label: 'CAPM expected return', value: rf + beta * (rm - rf), format: 'percent' }], [], alpha >= 0 ? 'Portfolio return is at or above the CAPM estimate for these inputs.' : 'Portfolio return is below the CAPM estimate for these inputs.')
    }
    case 'sharpe': case 'sortino': {
      const rp = v('portfolio', 'Portfolio return'), rf = v('riskFree', 'Risk-free / target rate'), dev = v(id === 'sharpe' ? 'deviation' : 'downside', id === 'sharpe' ? 'Standard deviation' : 'Downside deviation')
      if ([rp, rf].some((x) => x < -100 || x > 100)) throw new Error('Returns must be between −100% and 100%.')
      if (dev <= 0 || dev > 500) throw new Error('Deviation must be greater than zero and no more than 500%.')
      const ratio = (rp - rf) / dev
      return result([{ label: id === 'sharpe' ? 'Sharpe ratio' : 'Sortino ratio', value: ratio, format: 'number', emphasis: true }, { label: 'Excess return', value: rp - rf, format: 'percent' }, { label: id === 'sharpe' ? 'Total standard deviation' : 'Downside deviation', value: dev, format: 'percent' }], [], ratio > 0 ? 'The ratio is positive for the selected return and risk assumptions; compare only across consistent periods and definitions.' : 'The ratio is zero or negative for the selected return and risk assumptions.')
    }
    case 'treynor': {
      const rp = v('portfolio', 'Portfolio return'), rf = v('riskFree', 'Risk-free rate'), beta = v('beta', 'Portfolio beta'); if ([rp, rf].some((x) => x < -100 || x > 100)) throw new Error('Returns must be between −100% and 100%.')
      if (beta === 0 || Math.abs(beta) > 10) throw new Error('Beta must be non-zero and between −10 and 10.')
      const ratio = (rp - rf) / beta
      return result([{ label: 'Treynor ratio', value: ratio, format: 'number', emphasis: true }, { label: 'Excess return', value: rp - rf, format: 'percent' }, { label: 'Portfolio beta', value: beta, format: 'number' }], [], ratio > 0 ? 'This is positive excess return per beta unit for the selected inputs.' : 'This is zero or negative excess return per beta unit for the selected inputs.')
    }
    case 'scenarios': {
      const p = amount('monthly', 'Monthly investment'), t = years(), rates = [['Conservative', rate('conservative', 'Conservative return')], ['Base', rate('base', 'Base return')], ['Optimistic', rate('optimistic', 'Optimistic return')]], rows = rates.map(([label, r]) => ({ label, value: monthlyFund(p, r, months(t)) }))
      return result(rows.map((x) => ({ label: `${x.label} corpus`, value: x.value, format: 'currency', emphasis: x.label === 'Base' })), rows, 'These return scenarios are user-entered illustrations; they are not predictions or probability ranges.')
    }
    case 'rd': {
      const p = amount('monthly', 'Monthly deposit'), r = rate(), t = years(), n = months(t), mr = monthlyRate(r); let maturity = 0, points = []
      for (let m = 0; m < n; m++) { maturity = maturity * (1 + mr) + p; if ((m + 1) % 12 === 0 || m === n - 1) points.push({ label: `${Math.ceil((m + 1) / 12)}y`, value: maturity }) }
      const deposited = p * n
      return result([{ label: 'Total deposited', value: deposited, format: 'currency' }, { label: 'Estimated interest', value: maturity - deposited, format: 'currency' }, { label: 'Estimated maturity amount', value: maturity, format: 'currency', emphasis: true }], points, 'This estimate compounds each monthly end-of-month deposit using the entered annual rate converted to a monthly rate. Bank RD methods may differ.')
    }
    default: throw new Error('Choose a calculator to continue.')
  }
}

export function validateInputs(definition, values) {
  for (const field of definition.fields) {
    const value = values[field.id]
    if (field.type === 'select') { if (!field.options.some((option) => String(option.value) === String(value))) throw new Error(`Choose a valid option for ${field.label}.`); continue }
    if (field.optional && (value === '' || value === null || value === undefined)) continue
    if (value === '' || value === null || value === undefined) throw new Error(`${field.label} is required.`)
    const numeric = Number(value)
    if (!Number.isFinite(numeric)) throw new Error(`${field.label} must be a valid number.`)
    if (numeric < field.min) throw new Error(`${field.label} must be at least ${field.min}.`)
    if (numeric > field.max) throw new Error(`${field.label} must not exceed ${field.max}.`)
  }
  if (definition.id === 'cost-of-delay' && Number(values.delay) >= Number(values.years)) throw new Error('Delay must be shorter than the total investment horizon.')
}
