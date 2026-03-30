const BASE = '/api'

async function post(endpoint, body) {
  const res = await fetch(`${BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `Request failed: ${res.status}`)
  }
  return res.json()
}

export async function generateDNA(answers) { return post('/dna', { answers }) }
export async function sendChatMessage(messages, userProfile = {}) { const d = await post('/chat', { messages, userProfile }); return d.reply }
export async function getWeeklyReport() { const d = await post('/report', {}); return d.report }
export async function checkHealth() { const res = await fetch(`${BASE}/health`); return res.json() }

// Agentic APIs
export async function checkAffordability(item, price, userProfile = {}) { return post('/affordability', { item, price, userProfile }) }
export async function getVolatilityReport() { return post('/volatility', {}) }
export async function getPaydayPlan(amount, userProfile = {}) { return post('/payday', { amount, userProfile }) }
export async function getTaxEstimate(annualIncome) { return post('/tax', { annualIncome }) }
export async function getHealthScore() { return post('/health-score', {}) }
export async function getIncomeTarget(month) { return post('/income-target', { month }) }
export async function getSafetyMode(currentIncome, lastMonthIncome) { return post('/safety-mode', { currentIncome, lastMonthIncome }) }
