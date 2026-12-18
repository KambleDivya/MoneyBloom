import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { calculate, calculatorDefinitions, calculatorGroups, validateInputs } from '../utils/calculators.js'
import './Calculators.css'

const formatCurrency = (value) => Number(value).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })
const formatValue = (value, format) => {
  if (format === 'text') return String(value)
  if (format === 'currency') return formatCurrency(value)
  if (format === 'percent') return `${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}%`
  return Number(value).toLocaleString('en-IN', { maximumFractionDigits: 3 })
}
const initialValues = (definition) => Object.fromEntries(definition.fields.map((field) => [field.id, field.value]))
const recentlyKey = 'moneybloom-recent-calculators'

function CalculatorCard({ calculator, onOpen }) {
  return <article className="calc-card">
    <div className="calc-card-top"><span className="calc-icon">{calculator.icon}</span>{calculator.popular && <span className="popular-tag">Popular</span>}</div>
    <h3>{calculator.name}</h3><p>{calculator.description}</p>
    <button type="button" className="calc-card-button" onClick={() => onOpen(calculator.id)}>Calculate <span>→</span></button>
  </article>
}

function CalculatorDirectory({ onOpen }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [recentIds, setRecentIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem(recentlyKey) || '[]') } catch { return [] }
  })
  const query = search.trim().toLowerCase()
  const filtered = calculatorDefinitions.filter((item) => (category === 'all' || item.group === category) && (!query || `${item.name} ${item.description} ${item.group}`.toLowerCase().includes(query)))
  const popular = filtered.filter((item) => item.popular)
  const open = (id) => {
    const updated = [id, ...recentIds.filter((recent) => recent !== id)].slice(0, 4)
    setRecentIds(updated)
    try { localStorage.setItem(recentlyKey, JSON.stringify(updated)) } catch { /* Storage is optional. */ }
    onOpen(id)
  }
  return <div className="calculator-hub">
    <section className="calculator-hero">
      <p className="calc-eyebrow">MONEYBLOOM PLANNING TOOLS</p>
      <h1>Financial Calculators</h1>
      <p>Make smarter financial decisions. Plan your investments, understand your money and build your financial future with MoneyBloom.</p>
      <label className="calc-search"><span aria-hidden="true">⌕</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search calculators, goals, returns…" aria-label="Search calculators" /><kbd>{calculatorDefinitions.length} tools</kbd></label>
    </section>
    <div className="calc-category-list" aria-label="Calculator categories">
      <button type="button" className={category === 'all' ? 'selected' : ''} onClick={() => setCategory('all')}>All calculators <span>{calculatorDefinitions.length}</span></button>
      {calculatorGroups.map((group) => <button type="button" key={group.id} className={category === group.id ? 'selected' : ''} onClick={() => setCategory(group.id)}>{group.title}</button>)}
    </div>
    {!query && category === 'all' && recentIds.length > 0 && <section className="calc-directory-section recent-section">
      <div className="calc-section-heading"><div><p className="calc-eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Recently explored</h2></div></div>
      <div className="calc-card-grid">{recentIds.map((id) => calculatorDefinitions.find((tool) => tool.id === id)).filter(Boolean).map((tool) => <CalculatorCard key={tool.id} calculator={tool} onOpen={open} />)}</div>
    </section>}
    {!query && category === 'all' && <section className="calc-directory-section">
      <div className="calc-section-heading"><div><p className="calc-eyebrow">GOOD PLACE TO START</p><h2>Popular calculators</h2></div></div>
      <div className="calc-card-grid">{popular.map((tool) => <CalculatorCard key={tool.id} calculator={tool} onOpen={open} />)}</div>
    </section>}
    {calculatorGroups.filter((group) => category === 'all' || category === group.id).map((group) => {
      const tools = filtered.filter((tool) => tool.group === group.id)
      if (!tools.length) return null
      return <section className="calc-directory-section" key={group.id}>
        <div className="calc-section-heading"><div><p className="calc-eyebrow">{tools.length} CALCULATOR{tools.length === 1 ? '' : 'S'}</p><h2>{group.title}</h2><p>{group.subtitle}</p></div></div>
        <div className="calc-card-grid">{tools.map((tool) => <CalculatorCard key={tool.id} calculator={tool} onOpen={open} />)}</div>
      </section>
    })}
    {filtered.length === 0 && <div className="calc-empty"><span>⌕</span><h2>No calculators found</h2><p>Try another name or choose a different category.</p></div>}
    <p className="calc-disclaimer">All calculator results are estimates based on user-provided assumptions. Actual investment returns may vary. Market-linked investments involve risk, and past performance does not guarantee future results.</p>
  </div>
}

function CalculatorFields({ definition, values, onChange, onProfileChange }) {
  return <div className="calc-form-grid">{definition.fields.map((field) => <label className="calc-field" key={field.id}>
    <span>{field.label}</span>
    {field.type === 'select' ? <select value={values[field.id]} onChange={(event) => field.id === 'profile' ? onProfileChange(event.target.value) : onChange(field.id, event.target.value)}>
      {field.options.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
    </select> : <div className="calc-input-wrap"><input type="number" inputMode="decimal" value={values[field.id]} min={field.min} max={field.max} step={field.step} onChange={(event) => onChange(field.id, event.target.value)} /><span>{field.suffix || ''}</span></div>}
  </label>)}</div>
}

function ResultVisualization({ output }) {
  if (output.gradient) return <div className="allocation-visual">
    <div className="allocation-donut" style={{ background: output.gradient }} role="img" aria-label="Target asset allocation chart" />
    <div className="allocation-legend">{output.allocation.map((item, index) => <div key={item.label}><i style={{ background: output.colors[index] }} /><span>{item.label}</span><strong>{item.percent}%</strong></div>)}</div>
  </div>
  if (!output.chart?.length) return null
  const positiveValues = output.chart.map((item) => Math.max(0, item.value))
  const max = Math.max(...positiveValues, 1)
  return <div className="calc-result-chart" role="img" aria-label="Visual comparison of calculated values">
    {output.chart.map((item, index) => <div className="result-bar-item" key={`${item.label}-${index}`}>
      <div className="result-bar-track"><span style={{ height: `${Math.max(item.value > 0 ? 4 : 0, (Math.max(0, item.value) / max) * 100)}%` }} className={`result-bar color-${index % 4}`} /></div>
      <span>{item.label}</span>
    </div>)}
  </div>
}

function CalculatorDetail({ definition, onBack }) {
  const [values, setValues] = useState(() => initialValues(definition))
  const [output, setOutput] = useState(null)
  const [error, setError] = useState('')
  const onChange = (key, value) => {
    setValues((current) => ({ ...current, [key]: value, ...(definition.id === 'asset-allocation' && ['equity', 'debt', 'gold', 'cash', 'other'].includes(key) ? { profile: 'Custom' } : {}) }))
    setError('')
  }
  const onProfileChange = (profile) => {
    const presets = {
      Conservative: { equity: 25, debt: 55, gold: 10, cash: 10, other: 0 },
      Moderate: { equity: 50, debt: 30, gold: 10, cash: 5, other: 5 },
      Aggressive: { equity: 75, debt: 10, gold: 10, cash: 5, other: 0 },
    }
    setValues((current) => ({ ...current, profile, ...(presets[profile] || {}) }))
    setOutput(null)
  }
  const onCalculate = (event) => {
    event.preventDefault()
    try { validateInputs(definition, values); setOutput(calculate(definition.id, values)); setError('') }
    catch (reason) { setOutput(null); setError(reason instanceof Error ? reason.message : 'Unable to calculate with those values.') }
  }
  const onReset = () => { setValues(initialValues(definition)); setOutput(null); setError('') }
  return <div className="calculator-detail">
    <button type="button" className="calc-back-link" onClick={onBack}>← All calculators</button>
    <header className="calc-detail-heading"><span className="calc-icon large">{definition.icon}</span><div><p className="calc-eyebrow">{calculatorGroups.find((group) => group.id === definition.group)?.title}</p><h1>{definition.name}</h1><p>{definition.description}</p></div></header>
    <div className="calc-detail-grid">
      <form className="calc-workspace" onSubmit={onCalculate} noValidate>
        <div className="calc-workspace-heading"><div><h2>Enter your details</h2><p>Change the sample inputs to explore your own scenario.</p></div><span>₹ INR</span></div>
        <CalculatorFields definition={definition} values={values} onChange={onChange} onProfileChange={onProfileChange} />
        {error && <p className="calc-error" role="alert">{error}</p>}
        <div className="calc-form-actions"><button type="submit" className="calc-primary-button">Calculate <span>→</span></button><button type="button" className="calc-reset-button" onClick={onReset}>Reset</button></div>
        <div className="calc-assumption-note"><strong>Assumptions matter.</strong> Results use the values you enter and do not represent a bank or market quote.</div>
      </form>
      <section className={`calc-results${output ? ' has-result' : ''}`} aria-live="polite">
        {!output ? <div className="calc-result-placeholder"><span className="result-placeholder-icon">∿</span><h2>Your estimate will appear here</h2><p>Enter your details and calculate to see a breakdown, a simple visual and an explanation.</p></div> : <>
          <div className="calc-results-heading"><div><p className="calc-eyebrow">YOUR ESTIMATE</p><h2>Calculation results</h2></div><span className="estimate-badge">Illustrative</span></div>
          {output.items.map((item) => <div className={`calc-result-row${item.emphasis ? ' highlight' : ''}`} key={item.label}><span>{item.label}</span><strong>{formatValue(item.value, item.format)}</strong></div>)}
          <ResultVisualization output={output} />
          <p className="calc-interpretation">{output.interpretation}</p>
        </>}
      </section>
    </div>
    <section className="calc-learning">
      <div><p className="calc-eyebrow">MONEYBLOOM LEARNS WITH YOU</p><h2>Understand the estimate</h2></div>
      <div className="learning-grid">
        <article><span>01</span><h3>What is it?</h3><p>{definition.learn.what}</p></article>
        <article><span>02</span><h3>Why is it useful?</h3><p>{definition.learn.useful}</p></article>
        <article><span>03</span><h3>How does it work?</h3><p>{definition.learn.how}</p></article>
        <article><span>04</span><h3>Formula</h3><p>{definition.learn.formula}</p></article>
        <article><span>05</span><h3>Reading your result</h3><p>{definition.learn.read}</p></article>
        <article><span>06</span><h3>Assumptions & limits</h3><p>{definition.learn.limits}</p></article>
      </div>
    </section>
    <p className="calc-disclaimer">All calculator results are estimates based on user-provided assumptions. Actual investment returns may vary. Market-linked investments involve risk, and past performance does not guarantee future results.</p>
  </div>
}

export default function Calculators({ calculatorId }) {
  const navigate = useNavigate()
  const selected = useMemo(() => calculatorDefinitions.find((item) => item.id === calculatorId), [calculatorId])
  const open = (id) => navigate(`/dashboard/calculators/${id}`)
  const back = () => navigate('/dashboard/calculators')
  if (calculatorId && !selected) return <div className="calculator-hub calc-not-found"><h1>Calculator not found</h1><button type="button" className="calc-primary-button" onClick={back}>Browse calculators</button></div>
  return selected ? <CalculatorDetail key={selected.id} definition={selected} onBack={back} /> : <CalculatorDirectory onOpen={open} />
}
