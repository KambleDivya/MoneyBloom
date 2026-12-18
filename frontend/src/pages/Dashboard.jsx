import { Link, NavLink, useLocation } from 'react-router-dom'
import Calculators from './Calculators.jsx'
import './Dashboard.css'

const navigation = [
  { label: 'Dashboard', path: '/dashboard', end: true },
  { label: 'Transactions', path: '/dashboard/transactions' },
  { label: 'Budget Planner', path: '/dashboard/budget-planner' },
  { label: 'Savings Goals', path: '/dashboard/savings-goals' },
  { label: 'Investments', path: '/dashboard/investments' },
  { label: 'Financial Learning', path: '/dashboard/learning' },
  { label: 'Reports', path: '/dashboard/reports' },
  { label: 'Calculators', path: '/dashboard/calculators' },
]

const transactions = [
  { name: 'Monthly salary', category: 'Income', date: 'Dec 01, 2026', amount: 85000, type: 'income', mark: '↙' },
  { name: 'Fresh groceries', category: 'Food', date: 'Dec 04, 2026', amount: 2450, type: 'expense', mark: '↗' },
  { name: 'Metro card recharge', category: 'Transportation', date: 'Dec 06, 2026', amount: 800, type: 'expense', mark: '↗' },
  { name: 'Freelance project', category: 'Income', date: 'Dec 08, 2026', amount: 12500, type: 'income', mark: '↙' },
  { name: 'Electricity bill', category: 'Bills', date: 'Dec 10, 2026', amount: 1850, type: 'expense', mark: '↗' },
]

const budgets = [
  { label: 'Food & dining', spent: 8400, limit: 12000, tone: 'green' },
  { label: 'Shopping', spent: 6800, limit: 10000, tone: 'gold' },
  { label: 'Transportation', spent: 3200, limit: 6000, tone: 'blue' },
  { label: 'Bills & utilities', spent: 5400, limit: 8000, tone: 'purple' },
]

const goals = [
  { label: 'Emergency fund', note: '₹72,000 of ₹1,20,000', value: 60, tone: 'green' },
  { label: 'Goa holiday', note: '₹24,000 of ₹40,000', value: 60, tone: 'gold' },
  { label: 'New laptop', note: '₹45,000 of ₹75,000', value: 60, tone: 'blue' },
]

const monthlyData = [
  { month: 'Jul', income: 70, expense: 42 },
  { month: 'Aug', income: 78, expense: 48 },
  { month: 'Sep', income: 66, expense: 38 },
  { month: 'Oct', income: 86, expense: 53 },
  { month: 'Nov', income: 75, expense: 46 },
  { month: 'Dec', income: 90, expense: 56 },
]

const spending = [
  { label: 'Food', amount: '₹8,400', percent: '27%', color: '#527c5d' },
  { label: 'Shopping', amount: '₹6,800', percent: '22%', color: '#d8ae62' },
  { label: 'Transportation', amount: '₹3,200', percent: '10%', color: '#7594ad' },
  { label: 'Bills', amount: '₹5,400', percent: '17%', color: '#a18db6' },
  { label: 'Education', amount: '₹3,100', percent: '10%', color: '#d18f72' },
  { label: 'Entertainment', amount: '₹4,200', percent: '14%', color: '#82a89b' },
]

const detailCopy = {
  transactions: { title: 'Transactions', subtitle: 'A clear view of money moving in and out.', description: 'Your recent demo activity is listed below.' },
  'budget-planner': { title: 'Budget Planner', subtitle: 'Keep everyday spending aligned with your plans.', description: 'Demo budgets for this month.' },
  'savings-goals': { title: 'Savings Goals', subtitle: 'Small steps add up to meaningful milestones.', description: 'Track your current demo goals.' },
  investments: { title: 'Investments', subtitle: 'Build your investing knowledge at your own pace.', description: 'Investment tracking is a demo workspace. No accounts are connected.' },
  learning: { title: 'Financial Learning', subtitle: 'Build confidence with simple money habits.', description: 'A few ideas to explore this month.' },
  reports: { title: 'Reports', subtitle: 'Understand your month with a simple snapshot.', description: 'December demo summary.' },
  profile: { title: 'Your Profile', subtitle: 'Your personal MoneyBloom workspace.', description: 'Demo profile settings.' },
}

const formatRupees = (amount) => `₹${amount.toLocaleString('en-IN')}`

function DashboardHeader() {
  return (
    <header className="dash-header">
      <Link to="/" className="dash-brand" aria-label="MoneyBloom homepage">
        <span className="brand-mark">m</span><span>Money<span>Bloom</span></span>
      </Link>
      <nav className="dash-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <NavLink key={item.path} to={item.path} end={item.end} className={({ isActive }) => `dash-nav-link${isActive ? ' active' : ''}`}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <NavLink to="/dashboard/profile" className="profile-link" aria-label="Profile">
        <span className="avatar">A</span><span className="profile-name">Ananya</span><span className="chevron">⌄</span>
      </NavLink>
    </header>
  )
}

function PanelHeading({ title, hint, link }) {
  return (
    <div className="panel-heading">
      <div><h2>{title}</h2>{hint && <p>{hint}</p>}</div>
      {link && <Link to={link.to}>{link.label}<span aria-hidden="true"> →</span></Link>}
    </div>
  )
}

function MetricCard({ label, value, change, icon, tone }) {
  return (
    <article className="metric-card">
      <div className={`metric-icon ${tone}`}>{icon}</div>
      <p className="metric-label">{label}</p>
      <div className="metric-value">{value}</div>
      <p className="metric-change"><span>↗ {change}</span> <span>vs last month</span></p>
    </article>
  )
}

function TransactionRows({ compact = false }) {
  const rows = compact ? transactions.slice(0, 4) : transactions
  return (
    <div className="table-scroll">
      <table className="transaction-table">
        <thead><tr><th>Transaction</th><th>Category</th><th>Date</th><th className="amount-cell">Amount</th></tr></thead>
        <tbody>{rows.map((item) => (
          <tr key={item.name}>
            <td><span className={`transaction-mark ${item.type}`}>{item.mark}</span><span className="transaction-name">{item.name}</span></td>
            <td><span className="category-tag">{item.category}</span></td>
            <td className="date-cell">{item.date}</td>
            <td className={`amount-cell amount-${item.type}`}>{item.type === 'income' ? '+' : '−'}{formatRupees(item.amount)}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  )
}

function BudgetList({ compact = false }) {
  return <div className="budget-list">{(compact ? budgets.slice(0, 3) : budgets).map((item) => {
    const percent = Math.round((item.spent / item.limit) * 100)
    return <div className="budget-item" key={item.label}>
      <div className="budget-label-row"><span>{item.label}</span><span>{formatRupees(item.spent)} <span className="budget-muted">/ {formatRupees(item.limit)}</span></span></div>
      <div className="progress-track"><span className={`progress-fill ${item.tone}`} style={{ width: `${percent}%` }} /></div>
      <div className="budget-foot"><span>{percent}% used</span><span>{formatRupees(item.limit - item.spent)} left</span></div>
    </div>
  })}</div>
}

function SavingsList() {
  return <div className="goal-list">{goals.map((goal) => (
    <div className="goal-item" key={goal.label}>
      <div className="goal-top"><span className={`goal-dot ${goal.tone}`} /><div className="goal-copy"><strong>{goal.label}</strong><span>{goal.note}</span></div><strong>{goal.value}%</strong></div>
      <div className="progress-track"><span className={`progress-fill ${goal.tone}`} style={{ width: `${goal.value}%` }} /></div>
    </div>
  ))}</div>
}

function IncomeChart() {
  return <div className="income-chart" role="img" aria-label="Bar chart comparing demo monthly income and expenses from July to December">
    <div className="chart-y-labels"><span>₹1L</span><span>₹75k</span><span>₹50k</span><span>₹25k</span><span>₹0</span></div>
    <div className="chart-plot">
      <div className="chart-gridlines"><i /><i /><i /><i /><i /></div>
      <div className="chart-months">{monthlyData.map((month) => <div className="month-group" key={month.month}>
        <div className="bar-pair"><span className="bar income-bar" style={{ height: `${month.income}%` }} /><span className="bar expense-bar" style={{ height: `${month.expense}%` }} /></div>
        <span className="month-label">{month.month}</span>
      </div>)}</div>
    </div>
  </div>
}

function SpendingChart() {
  return <div className="spending-content">
    <div className="donut-chart" role="img" aria-label="Demo spending breakdown by category">
      <div className="donut-hole"><strong>₹31.1k</strong><span>Total spent</span></div>
    </div>
    <div className="spending-legend">{spending.map((item) => <div className="legend-item" key={item.label}>
      <span className="legend-dot" style={{ background: item.color }} /><span className="legend-name">{item.label}</span><strong>{item.percent}</strong>
    </div>)}</div>
  </div>
}

function QuickActions() {
  const actions = [
    { icon: '+', label: 'Add Income', tone: 'mint' },
    { icon: '−', label: 'Add Expense', tone: 'rose' },
    { icon: '▤', label: 'Create Budget', tone: 'cream' },
    { icon: '◎', label: 'Set Savings Goal', tone: 'lilac' },
  ]
  return <div className="quick-actions">{actions.map((action) => <button className="quick-action" key={action.label} onClick={() => window.alert(`${action.label} is a demo action.`)}>
    <span className={`action-icon ${action.tone}`}>{action.icon}</span><span>{action.label}</span><span className="action-arrow">↗</span>
  </button>)}</div>
}

function DashboardHome() {
  return <>
    <section className="welcome-row">
      <div><p className="eyebrow">WEDNESDAY, DECEMBER 17, 2026</p><h1>Welcome back, Ananya<span>!</span></h1><p className="welcome-subtitle">Here's an overview of your financial journey.</p></div>
      <button className="period-select">◷ <span>This month</span>⌄</button>
    </section>
    <div className="demo-notice"><span>✦</span><span>Demo dashboard · Sample data only · No bank accounts connected</span></div>
    <section className="metric-grid" aria-label="Financial overview">
      <MetricCard label="Total Balance" value="₹2,48,650" change="8.2%" icon="₹" tone="mint" />
      <MetricCard label="Total Income" value="₹97,500" change="12.4%" icon="↙" tone="blue" />
      <MetricCard label="Total Expenses" value="₹31,100" change="4.8%" icon="↗" tone="rose" />
      <MetricCard label="Total Savings" value="₹66,400" change="16.1%" icon="◈" tone="gold" />
    </section>
    <section className="analytics-grid">
      <article className="panel income-panel">
        <PanelHeading title="Income vs expenses" hint="Your money flow over the last 6 months" />
        <div className="chart-summary"><strong>₹97,500</strong><span className="summary-label"> income this month</span><span className="chart-legend"><i className="income-key" />Income <i className="expense-key" />Expenses</span></div>
        <IncomeChart />
      </article>
      <article className="panel spending-panel">
        <PanelHeading title="Spending breakdown" hint="Where your money went this month" />
        <SpendingChart />
      </article>
    </section>
    <section className="middle-grid">
      <article className="panel">
        <PanelHeading title="Savings goals" hint="You're making lovely progress" link={{ to: '/dashboard/savings-goals', label: 'View goals' }} />
        <SavingsList />
      </article>
      <article className="panel">
        <PanelHeading title="Monthly budget" hint="₹23,800 of ₹36,000 spent" link={{ to: '/dashboard/budget-planner', label: 'See budgets' }} />
        <BudgetList compact />
      </article>
    </section>
    <section className="panel transactions-panel">
      <PanelHeading title="Recent transactions" hint="Your latest money activity" link={{ to: '/dashboard/transactions', label: 'All transactions' }} />
      <TransactionRows compact />
    </section>
    <section className="bottom-grid">
      <article className="insight-card"><div className="insight-icon">✦</div><div><p className="insight-kicker">A LITTLE INSIGHT</p><h2>You're building a steady rhythm.</h2><p>Your savings grew by 16% this month. Keeping dining spend within budget could add another ₹3,600 to your goals.</p></div><span className="insight-sparkle">✧</span></article>
      <article className="panel quick-panel"><PanelHeading title="Quick actions" hint="A little step goes a long way" /><QuickActions /></article>
    </section>
    <footer className="dashboard-footer">Made for your money journey <span>·</span> All figures shown are sample demo data</footer>
  </>
}

function SectionDetail({ section }) {
  const info = detailCopy[section] || detailCopy.reports
  return <section className="section-detail">
    <p className="eyebrow">YOUR MONEY, YOUR WAY</p><h1>{info.title}</h1><p className="welcome-subtitle">{info.subtitle}</p>
    <div className="demo-notice"><span>✦</span><span>Demo workspace · Sample data only · No bank accounts connected</span></div>
    <article className="panel detail-panel"><PanelHeading title={info.title} hint={info.description} />
      {section === 'transactions' && <TransactionRows />}
      {section === 'budget-planner' && <BudgetList />}
      {section === 'savings-goals' && <SavingsList />}
      {section === 'investments' && <p className="detail-message">Your sample portfolio will appear here when you add demo holdings.</p>}
      {section === 'learning' && <div className="learning-tip"><span>01</span><div><strong>Try a weekly money check-in</strong><p>Spend five minutes reviewing recent activity and one upcoming expense. Small, regular check-ins can make planning feel easier.</p></div></div>}
      {section === 'reports' && <div className="report-summary"><div><span>Income</span><strong>₹97,500</strong></div><div><span>Expenses</span><strong>₹31,100</strong></div><div><span>Saved this month</span><strong>₹66,400</strong></div></div>}
      {section === 'profile' && <div className="profile-detail"><span className="avatar large">A</span><div><strong>Ananya Sharma</strong><span>Personal demo account</span></div></div>}
    </article>
    <Link className="back-dashboard" to="/dashboard">← Back to dashboard</Link>
  </section>
}

export default function Dashboard() {
  const { pathname } = useLocation()
  const section = pathname.replace(/\/$/, '').split('/')[2]
  if (section === 'calculators') {
    return <DashboardCalculatorArea pathname={pathname} />
  }
  return <div className="dashboard-shell">
    <DashboardHeader />
    <main className="dashboard-main">{section ? <SectionDetail section={section} /> : <DashboardHome />}</main>
  </div>
}

function DashboardCalculatorArea({ pathname }) {
  const calculatorId = pathname.replace(/\/$/, '').split('/')[3]
  return <div className="dashboard-shell">
    <DashboardHeader />
    <main className="dashboard-main calculator-dashboard-main">
      <Calculators calculatorId={calculatorId} />
    </main>
  </div>
}
