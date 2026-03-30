import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'] }))
app.use(express.json()  )

// ─── Health ──────────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mode: 'free-local', timestamp: new Date().toISOString() })
})

// ─── Helpers ─────────────────────────────────────────────────────────────────
const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

// User financial snapshot (mirrors mockData.js)
const USER = {
  name: 'Priya Sharma', occupation: 'Freelance UX Designer', city: 'Mumbai',
  monthlyIncome: 55000, monthlySpent: 18513, emergencyFund: 11200,
  emergencyDays: 11, emergencyTarget: 60000,
  monthlyExpenses: 18000, rent: 12000,
  incomeHistory: [38000, 5000, 18000, 55000],
  goals: [
    { name: 'Goa Trip',       target: 25000,  current: 10750, emoji: '🏖️' },
    { name: 'Emergency Fund', target: 60000,  current: 11200, emoji: '🛡️' },
    { name: 'MacBook Pro',    target: 150000, current: 8400,  emoji: '💻' },
    { name: 'Mutual Fund',    target: 500000, current: 32000, emoji: '📈' },
  ],
  spending: { food:7572, transport:450, entertainment:1668, bills:3923, shopping:7699, health:1500, impulse:4110, investment:5000 },
  lateNightSpend: 4834, weekendSpend: 7250,
}

// ─── DNA ─────────────────────────────────────────────────────────────────────
app.post('/api/dna', (req, res) => {
  const { answers } = req.body || {}
  const a = answers || {}

  // Score based on answers
  let saving = 40, discipline = 40, consistency = 35, growth = 45, spending = 60
  if (a.trackingFreq === 'always') { discipline += 25; consistency += 20 }
  else if (a.trackingFreq === 'sometimes') { discipline += 10 }
  if (a.firstAction === 'save') { saving += 30; discipline += 15 }
  else if (a.firstAction === 'invest') { saving += 20; growth += 25 }
  else if (a.firstAction === 'spend') { spending += 20; saving -= 10 }
  if (a.incomeType === 'irregular') { consistency -= 15 }
  if (a.goal && a.goal.length > 10) { growth += 10 }

  const cap = v => Math.min(100, Math.max(10, v))

  // Pick archetype
  let type = 'Irregular Earner', pattern = 'Feast-or-Famine Spender'
  if (discipline > 65 && saving > 60) { type = 'Steady Builder'; pattern = 'Consistent Wealth Creator' }
  else if (growth > 65) { type = 'Growth Seeker'; pattern = 'Ambitious Future Planner' }
  else if (spending > 75) { type = 'Impulse Spender'; pattern = 'Reactive Money Handler' }
  else if (saving > 60) { type = 'Smart Saver'; pattern = 'Disciplined Goal Tracker' }

  const profiles = {
    'Steady Builder':    { strength:'Consistent savings discipline', risk:'Under-investing growth funds',   insight:'You save well but may be leaving money on the table by not investing enough.',   advice:'Move at least 20% of savings into index funds for long-term compounding.' },
    'Growth Seeker':     { strength:'Long-term wealth vision',       risk:'Neglecting short-term safety',  insight:'You think big but often skip the emergency fund — one bad month can undo months of growth.', advice:'Build a 3-month emergency fund before scaling investments.' },
    'Impulse Spender':   { strength:'High earning potential',        risk:'Lifestyle inflation after income', insight:'You earn well but spending spikes the moment income arrives — you need automation.', advice:'Auto-transfer 30% to savings within 1 hour of every payment received.' },
    'Smart Saver':       { strength:'Goal-oriented mindset',         risk:'Too conservative with investments', insight:'You save well but inflation quietly erodes your cash — time to put it to work.', advice:'Start a ₹1,000/month SIP in an index fund today.' },
    'Irregular Earner':  { strength:'Goal-oriented ambitious mindset', risk:'Euphoria spending post-income', insight:'You earn well but spend without a system — one structure away from stability.', advice:'Automate savings the moment income arrives — before the urge to spend kicks in.' },
  }

  const p = profiles[type] || profiles['Irregular Earner']
  res.json({ type, pattern, ...p, radarScores: { saving: cap(saving), spending: cap(spending), discipline: cap(discipline), consistency: cap(consistency), growth: cap(growth) } })
})

// ─── Chat ─────────────────────────────────────────────────────────────────────
app.post('/api/chat', (req, res) => {
  const { messages } = req.body || {}
  const lastMsg = (messages?.at(-1)?.content || '').toLowerCase()

  const responses = {
    goa: `You're 43% to your Goa trip goal (₹10,750 of ₹25,000). At your current savings rate you'll hit the July deadline — but just barely. The ₹4,200 shopping spree yesterday set you back about 2 weeks. If you redirect ₹3,000 from entertainment this month and skip one weekend splurge, you'll hit 71% by month end. Want me to set that as a weekly target? 🏖️`,
    macbook: `Honestly? Not this month, Priya. Your emergency fund covers only 11 days — that's the real emergency. The MacBook at ₹1,50,000 would take all your savings and leave you financially exposed. Wait 4 months: keep your ₹5,000 SIP, add ₹8,400/month to the MacBook jar, and you'll have it fully funded by May without touching your safety net. 💻`,
    leak: `Three clear leaks in your finances right now:\n\n1️⃣ Late-night spending — ₹4,834/month between 10pm–2am. That's ₹58,000/year on impulse orders.\n2️⃣ Post-income euphoria — you spent ₹7,699 on shopping within 24hrs of your payment arriving.\n3️⃣ Zombie subscriptions — FitTrack Pro (₹199) and Notion Pro (₹320) together cost ₹519/month and you haven't touched them in months.\n\nFix all three and you reclaim ₹5,353/month instantly.`,
    emergency: `Your emergency fund at ₹11,200 is critically low — it covers only 11 days. Your target is ₹60,000 (90 days). Here's the fastest path: from your ₹55,000 income today, allocate ₹15,000 directly to emergency fund. Do this before anything else. In 4 months of consistent top-ups you'll hit your target and finally have real financial stability. 🛡️`,
    'late-night': `Your late-night habit (10pm–2am) costs ₹4,834/month — ₹58,000/year. That's a MacBook Pro annually, gone to midnight Swiggy and 1am Amazon orders. The ₹3,499 earphones at 1:23am two days ago are a perfect example. One practical fix: set a phone downtime from 11pm–7am for shopping apps. Simple, free, saves ₹58k/year. 🌙`,
    invest: `At your income level, yes — ₹5,000/month in your SIP is the right call. But I'd pause increasing it until your emergency fund hits ₹30,000 (currently ₹11,200). Once you have that buffer, step it up to ₹8,000/month. Your income is irregular, so investments should come after safety, not before. 📈`,
    plan: `Here's your 90-day plan, Priya:\n\n📅 Month 1 (Now): Emergency fund → ₹26,200. Cancel FitTrack + Notion (save ₹519/mo).\n📅 Month 2: Emergency fund → ₹41,400. Goa Trip → ₹18,750.\n📅 Month 3: Emergency fund → ₹56,600. MacBook jar → ₹16,800.\n\nThis assumes ₹35,000+ income each month. On a low month, pause MacBook contributions first.`,
    risk: `Your single biggest risk right now is your emergency fund — only 11 days coverage. You had zero income for 2 consecutive months recently. If that happens again tomorrow, you have 11 days before you can't pay rent. Everything else — goals, investments, lifestyle — is secondary to fixing this first. Prioritise it above everything.`,
  }

  let reply = `Hey Priya! I'm looking at your financial data right now.\n\nYou received ₹55,000 today — great income month. Your emergency fund is at ₹11,200 (11 days), which is the most urgent thing to fix.\n\nAsk me anything specific: your goals, spending leaks, investment advice, or a savings plan. I'll give you advice based on your actual numbers.`

  if (lastMsg.includes('goa') || lastMsg.includes('trip')) reply = responses.goa
  else if (lastMsg.includes('macbook') || lastMsg.includes('laptop') || lastMsg.includes('afford')) reply = responses.macbook
  else if (lastMsg.includes('leak') || lastMsg.includes('wasting') || lastMsg.includes('where')) reply = responses.leak
  else if (lastMsg.includes('emergency') || lastMsg.includes('fund')) reply = responses.emergency
  else if (lastMsg.includes('late') || lastMsg.includes('night') || lastMsg.includes('midnight')) reply = responses['late-night']
  else if (lastMsg.includes('invest') || lastMsg.includes('sip') || lastMsg.includes('mutual')) reply = responses.invest
  else if (lastMsg.includes('plan') || lastMsg.includes('90') || lastMsg.includes('strategy')) reply = responses.plan
  else if (lastMsg.includes('risk') || lastMsg.includes('biggest') || lastMsg.includes('danger')) reply = responses.risk
  else if (lastMsg.includes('hello') || lastMsg.includes('hi') || lastMsg.includes('hey')) reply = `Hey Priya! 👋 Great to see you. You got ₹55,000 today — solid month. Your emergency fund is at 11 days (target: 90), and I've spotted ₹4,834/month quietly draining through late-night habits. Ask me anything — goals, spending, tax, investments — I know your full financial picture.`
  else if (lastMsg.includes('saving') || lastMsg.includes('save')) reply = `You're saving ₹36,487 this month — a 66% savings rate, which is excellent for a gig worker. The key now is allocating it smartly: ₹15,000 to emergency fund first, ₹5,000 to Goa trip, rest stays liquid. Don't let it sit idle in a regular savings account — your emergency fund jar should be in a liquid mutual fund earning 6-7%. 💰`
  else if (lastMsg.includes('tax')) reply = `As a freelancer earning ~₹6.6L/year, your estimated tax is around ₹38,000–₹45,000 under the old regime. You can reduce this significantly: ₹1.5L under 80C (ELSS/PPF), ₹25,000 under 80D (health insurance), and professional expenses as business deductions. Head to the Tax Planner page for a full breakdown based on your income. 🧾`
  else if (lastMsg.includes('weekend')) reply = `Weekend splurges cost you ₹7,250 this month — 39% of all spending. The pattern: you're more likely to overspend on Saturdays and Sundays, especially post-income. One effective tactic: set a weekend cash budget of ₹2,000 in a separate UPI wallet on Fridays. When it's gone, it's gone. That alone saves ₹5,000+/month.`
  else if (lastMsg.includes('subscription') || lastMsg.includes('zombie')) reply = `You have 2 zombie subscriptions: FitTrack Pro (₹199/mo, unused 120 days) and Notion Pro (₹320/mo, unused 150 days). That's ₹519/month — ₹6,228/year — for apps you've completely forgotten about. Cancel both today. Takes 5 minutes, saves ₹6,228 annually. Redirect that to your Goa trip jar. 💀`

  res.json({ reply })
})

// ─── Weekly Report ────────────────────────────────────────────────────────────
app.post('/api/report', (req, res) => {
  const reports = [
    "This week was a financial turning point, Priya — ₹55,000 landed after 2 tough months, and your Salary Architect is ready to put every rupee to work before the post-income spending window kicks in. The ₹4,200 shopping haul and ₹3,499 earphones at 1am are classic euphoria patterns — your emergency fund at 11 days means the next dry spell is just one month away from real trouble. Your one action this week: lock ₹15,000 into your emergency fund account before you do anything else, and watch your Goa trip hit 71% by Sunday.",
    "Great income week, Priya — ₹55,000 received today puts you in your strongest position in 3 months. Your late-night spending pattern is already showing up (₹890 Swiggy at midnight, ₹3,499 Amazon at 1am), so the next 48 hours are your highest financial risk window. Lock your emergency fund top-up tonight, set your Salary Architect allocations, and your March could be the month you finally break the feast-or-famine cycle.",
    "Your finances this week have a clear story, Priya — big income, but the old patterns are showing up immediately. Two impulse purchases in 24 hours of payment totalling ₹7,699 is your post-income euphoria playing out exactly as your DNA profile predicted. The fix is simple and takes 10 minutes: activate Salary Architect right now, move ₹15,000 to emergency fund, and put your shopping apps on a 24-hour delay rule.",
  ]
  res.json({ report: reports[rand(0, reports.length - 1)] })
})

// ─── Affordability Agent ──────────────────────────────────────────────────────
app.post('/api/affordability', (req, res) => {
  const { item = 'item', price = 0 } = req.body || {}
  const p = parseFloat(price)

  // Hidden cost estimation by item type
  const name = item.toLowerCase()
  let gst = 0, accessories = 0, maintenance = 0, insurance = 0, label = item

  if (name.includes('car') || name.includes('vehicle')) {
    gst = p * 0.28; insurance = p * 0.04; maintenance = 3000; accessories = 15000; label = 'Vehicle'
  } else if (name.includes('bike') || name.includes('scooter')) {
    gst = p * 0.18; insurance = p * 0.03; maintenance = 1000; accessories = 5000; label = 'Two-wheeler'
  } else if (name.includes('phone') || name.includes('iphone') || name.includes('mobile')) {
    gst = 0; accessories = 3000; maintenance = 500; label = 'Smartphone'
  } else if (name.includes('laptop') || name.includes('macbook') || name.includes('computer')) {
    gst = 0; accessories = 5000; maintenance = 500; label = 'Laptop'
  } else if (name.includes('tv') || name.includes('television')) {
    gst = p * 0.18; accessories = 2000; maintenance = 500; label = 'TV'
  } else if (name.includes('camera')) {
    gst = p * 0.18; accessories = 8000; maintenance = 1000; label = 'Camera'
  } else {
    gst = p * 0.18; accessories = Math.round(p * 0.05); label = item
  }

  const realCost = Math.round(p + gst + accessories + maintenance * 3 + insurance)
  const avgIncome = USER.incomeHistory.reduce((a, b) => a + b, 0) / USER.incomeHistory.length
  const monthsOfIncome = (realCost / avgIncome).toFixed(1)
  const monthlySavings = USER.monthlyIncome - USER.monthlySpent
  const weeksOfSavings = (realCost / (monthlySavings / 4)).toFixed(1)
  const newEmergencyFund = USER.emergencyFund - Math.min(realCost * 0.5, USER.emergencyFund * 0.3)
  const newSavingsRate = Math.max(0, Math.round(((monthlySavings - realCost / 12) / USER.monthlyIncome) * 100))

  let verdict = 'no'
  if (p < 5000) verdict = 'yes'
  else if (p < 20000 && USER.emergencyFund > 30000) verdict = 'yes'
  else if (p < 50000 && USER.emergencyFund > 40000) verdict = 'wait'
  else verdict = 'no'

  const waitMonths = verdict === 'no' ? Math.ceil((realCost - monthlySavings * 3) / (monthlySavings * 0.5)) : 0

  const alternatives = []
  if (name.includes('iphone')) alternatives.push({ option: 'Refurbished iPhone (prev gen)', saving: Math.round(p * 0.35) }, { option: 'OnePlus / Samsung flagship', saving: Math.round(p * 0.5) }, { option: 'Wait for sale / no-cost EMI', saving: Math.round(p * 0.1) })
  else if (name.includes('macbook') || name.includes('laptop')) alternatives.push({ option: 'Refurbished MacBook (1yr old)', saving: Math.round(p * 0.3) }, { option: 'Dell XPS / Lenovo ThinkPad', saving: Math.round(p * 0.4) }, { option: 'Buy after 4 months savings', saving: Math.round(p * 0.05) })
  else if (name.includes('car')) alternatives.push({ option: '2-year old used car', saving: Math.round(p * 0.45) }, { option: 'Lease instead of buy', saving: Math.round(p * 0.6) }, { option: 'Delay 6 months — save EMI stress', saving: Math.round(p * 0.02 * 6) })
  else alternatives.push({ option: `Wait 3 months, save for it`, saving: Math.round(realCost * 0.05) }, { option: 'Buy second-hand / refurbished', saving: Math.round(p * 0.4) })

  const verdictReasons = {
    yes: `Affordable now — won't significantly harm your financial health.`,
    wait: `Borderline — your emergency fund is too low to absorb this comfortably right now.`,
    no: `Not now — your emergency fund covers only ${USER.emergencyDays} days and this would drain your savings.`,
  }

  const insights = {
    yes: `Small purchase, no major impact. Still track it — small leaks add up. `,
    wait: `Your income is irregular. Buying now risks a cash crunch in a low-income month.`,
    no: `At ${monthsOfIncome} months of average income, this needs planning — not an impulse decision.`,
  }

  const breakdown = [
    { label: 'Base price', amount: p },
    gst > 0 && { label: 'GST / taxes', amount: Math.round(gst) },
    accessories > 0 && { label: 'Accessories / setup', amount: accessories },
    maintenance > 0 && { label: 'Maintenance (3 months)', amount: maintenance * 3 },
    insurance > 0 && { label: 'Insurance (1 year)', amount: Math.round(insurance) },
  ].filter(Boolean)

  res.json({
    verdict,
    verdictReason: verdictReasons[verdict],
    realCost,
    realCostBreakdown: breakdown,
    monthsOfIncome: `${monthsOfIncome} months of avg income`,
    weeksOfSavings: `${weeksOfSavings} weeks of savings`,
    emergencyFundImpact: `Emergency fund drops from ${USER.emergencyDays} days → ~${Math.max(3, USER.emergencyDays - 5)} days coverage`,
    goalImpact: `Goa Trip goal delayed by ~${Math.round(realCost / (monthlySavings * 0.3))} weeks`,
    savingsRateAfter: newSavingsRate,
    alternatives,
    waitMonths: Math.max(0, waitMonths),
    insight: insights[verdict],
  })
})

// ─── Income Volatility ────────────────────────────────────────────────────────
app.post('/api/volatility', (req, res) => {
  const history = USER.incomeHistory
  const avg = history.reduce((a, b) => a + b, 0) / history.length
  const variance = history.reduce((s, v) => s + Math.pow(v - avg, 2), 0) / history.length
  const stdDev = Math.sqrt(variance)
  const volatilityPercent = Math.round((stdDev / avg) * 100)
  const stabilityScore = Math.max(10, Math.min(90, 100 - volatilityPercent))

  let stabilityLabel = 'Stable', stabilityColor = 'green'
  if (stabilityScore < 40) { stabilityLabel = 'Highly Volatile'; stabilityColor = 'red' }
  else if (stabilityScore < 65) { stabilityLabel = 'Moderately Volatile'; stabilityColor = 'amber' }

  // Weighted prediction (recent months weigh more)
  const weights = [0.1, 0.2, 0.3, 0.4]
  const predictedNextMonth = Math.round(history.reduce((s, v, i) => s + v * weights[i], 0))
  const safeMonthlyBudget = Math.round(avg * 0.65)
  const emergencyFundTarget = USER.monthlyExpenses * 3

  res.json({
    stabilityScore,
    stabilityLabel,
    stabilityColor,
    avgMonthlyIncome: Math.round(avg),
    predictedNextMonth,
    confidence: stabilityScore < 40 ? 'low' : stabilityScore < 65 ? 'medium' : 'high',
    volatilityPercent,
    recommendations: [
      { action: 'Build 3-month emergency fund immediately', impact: `Cover ${inr(emergencyFundTarget)} in expenses during dry months`, urgency: 'high' },
      { action: 'Set up income-smoothing bucket', impact: 'Transfer 30% of every payment to a separate savings account', urgency: 'high' },
      { action: 'Get 2 monthly retainer clients', impact: 'Guarantees ₹15,000–₹20,000/month baseline income', urgency: 'medium' },
      { action: 'Raise rates by 15-20%', impact: `Add ${inr(Math.round(avg * 0.175))} to average monthly income`, urgency: 'medium' },
      { action: 'Build a 6-month project pipeline', impact: 'Reduces zero-income months from 2/year to 0', urgency: 'low' },
    ],
    safeMonthlyBudget,
    emergencyFundTarget,
    insight: `Your income swings ${volatilityPercent}% month-to-month — you need a buffer account, not just a budget.`,
  })
})

// ─── Payday Planner ───────────────────────────────────────────────────────────
app.post('/api/payday', (req, res) => {
  const { amount = 55000 } = req.body || {}
  const amt = parseFloat(amount)

  // Allocation logic based on financial priorities
  const emergencyGap = USER.emergencyTarget - USER.emergencyFund  // 48,800
  const emergencyContrib = Math.min(Math.round(amt * 0.27), emergencyGap)   // 27%
  const rent = USER.rent                                                      // 12,000
  const sip = 5000
  const goaGap = 25000 - 10750
  const goaContrib = Math.min(Math.round(amt * 0.09), goaGap)               // 9%
  const weeklySpend = Math.round(amt * 0.10)                                 // 10%
  const remaining = amt - emergencyContrib - rent - sip - goaContrib - weeklySpend

  const allocations = [
    { bucket: 'Emergency Shield', emoji: '🛡️', amount: emergencyContrib, percentage: Math.round(emergencyContrib/amt*100), reason: 'Critically low — only 11 days covered', priority: 1 },
    { bucket: 'Rent & Bills',     emoji: '🏠', amount: rent,             percentage: Math.round(rent/amt*100),             reason: 'Fixed obligation — pay immediately',  priority: 2 },
    { bucket: 'SIP Investment',   emoji: '📈', amount: sip,              percentage: Math.round(sip/amt*100),              reason: 'Keep compounding — do not skip',       priority: 3 },
    { bucket: 'Goa Trip Goal',    emoji: '🏖️', amount: goaContrib,       percentage: Math.round(goaContrib/amt*100),       reason: `Goal at 43% — deadline in 5 months`,  priority: 4 },
    { bucket: 'Weekly Budget',    emoji: '💳', amount: weeklySpend,      percentage: Math.round(weeklySpend/amt*100),      reason: 'Controlled spending pool for the week', priority: 5 },
    { bucket: 'Buffer / Liquid',  emoji: '💰', amount: remaining,        percentage: Math.round(remaining/amt*100),        reason: 'Keep liquid — low income month safety',  priority: 6 },
  ].filter(a => a.amount > 0)

  const newGoaPct = Math.round(((10750 + goaContrib) / 25000) * 100)

  res.json({
    allocations,
    firstAction: `Transfer ${inr(emergencyContrib)} to Emergency Shield account RIGHT NOW — before anything else.`,
    riskWindow: 'Next 48 hours are highest-risk — your post-income spending pattern spikes 45% after a big payment.',
    goalBoost: { goal: '🏖️ Goa Trip', newPercent: newGoaPct, message: `Adding ${inr(goaContrib)} today takes Goa from 43% → ${newGoaPct}% funded!` },
    insight: 'You tend to spend 45% more in the 24 hours after income arrives. Allocate tonight, then sleep on it.',
  })
})

// ─── Tax Estimator ────────────────────────────────────────────────────────────
app.post('/api/tax', (req, res) => {
  const { annualIncome = 660000 } = req.body || {}
  const gross = parseFloat(annualIncome)

  // Old regime calculation (better for freelancers with deductions)
  const professionalTax = 2400
  const section80C = Math.min(150000, 60000)  // SIP ₹5k/mo = 60k/yr
  const section80D = 25000  // health insurance
  const npsDeduction = Math.min(50000, gross * 0.1)
  const businessExpenses = Math.round(gross * 0.3)  // 30% expense deduction for freelancers

  const totalDeductions = professionalTax + section80C + section80D + npsDeduction + businessExpenses
  const taxable = Math.max(0, gross - totalDeductions)

  // Income tax slabs (old regime FY 2024-25)
  let tax = 0
  if (taxable > 1000000)      tax = (taxable - 1000000) * 0.30 + 112500
  else if (taxable > 500000)  tax = (taxable - 500000) * 0.20 + 12500
  else if (taxable > 250000)  tax = (taxable - 250000) * 0.05
  const cess = tax * 0.04
  const estimatedTax = Math.round(tax + cess)
  const effectiveRate = gross > 0 ? parseFloat(((estimatedTax / gross) * 100).toFixed(1)) : 0

  // Tax saving potential (what more they could save)
  const remaining80C = 150000 - section80C
  const taxSavingPotential = Math.round((remaining80C * 0.2) + (50000 - section80D) * 0.1 + 15000)

  res.json({
    grossIncome: gross,
    taxableIncome: taxable,
    estimatedTax,
    effectiveRate,
    taxSavingPotential,
    deductions: [
      { section: 'Sec 80C', description: 'SIP / ELSS / PPF / LIC', maxLimit: 150000, recommended: 150000, instrument: 'ELSS Mutual Fund' },
      { section: 'Sec 80D', description: 'Health Insurance Premium', maxLimit: 25000, recommended: 25000, instrument: 'Health Insurance' },
      { section: 'Sec 80CCD', description: 'NPS Contribution', maxLimit: 50000, recommended: 50000, instrument: 'National Pension System' },
      { section: 'Business Exp', description: 'Freelance Expenses (30% of income)', maxLimit: Math.round(gross * 0.3), recommended: Math.round(gross * 0.3), instrument: 'Receipts & Invoices' },
    ],
    quarterlyAdvanceTax: Math.round(estimatedTax / 4),
    gstApplicable: gross > 2000000,
    gstThreshold: 2000000,
    actionItems: [
      { action: 'Max out 80C with ELSS SIP', deadline: 'March 31', saving: Math.round(remaining80C * 0.2) },
      { action: 'Buy health insurance policy', deadline: 'Before March 31', saving: Math.round((25000 - section80D) * 0.1) },
      { action: 'Open NPS account & invest', deadline: 'Before March 31', saving: Math.round(npsDeduction * 0.2) },
      { action: 'Pay advance tax Q4 installment', deadline: 'March 15', saving: Math.round(estimatedTax * 0.01) },
    ],
    netTakeHome: gross - estimatedTax,
    insight: `At ${effectiveRate}% effective rate, smart deductions can bring this down to under 5%.`,
  })
})

// ─── Financial Health Score ───────────────────────────────────────────────────
app.post('/api/health-score', (req, res) => {
  const avgIncome = USER.incomeHistory.reduce((a, b) => a + b, 0) / USER.incomeHistory.length

  // Calculate real scores from data
  const incomeStability = Math.max(15, Math.min(85, 100 - 60))       // volatile = 40
  const emergencyScore  = Math.round((USER.emergencyFund / USER.emergencyTarget) * 100 * 0.6)  // 11.2%
  const savingsScore    = Math.min(95, Math.round(((USER.monthlyIncome - USER.monthlySpent) / USER.monthlyIncome) * 100))  // 66%
  const goalScore       = Math.round(USER.goals.reduce((s, g) => s + (g.current / g.target), 0) / USER.goals.length * 100)
  const spendingScore   = Math.max(25, 75 - Math.round((USER.lateNightSpend / USER.monthlySpent) * 100))
  const investScore     = USER.spending.investment > 0 ? Math.min(80, Math.round((USER.spending.investment / USER.monthlyIncome) * 200)) : 10
  const debtScore       = 90  // no debt mentioned

  const categories = [
    { name: 'Income Stability',   score: incomeStability, weight: 20, status: 'Highly Volatile',  tip: 'Add retainer clients for baseline income' },
    { name: 'Emergency Fund',     score: emergencyScore,  weight: 25, status: 'Critical',          tip: 'Need 90 days — currently only 11 days' },
    { name: 'Savings Rate',       score: savingsScore,    weight: 20, status: 'Excellent',         tip: '66% savings rate this month — great!' },
    { name: 'Goal Progress',      score: goalScore,       weight: 15, status: 'On Track',          tip: 'Goa trip 43% — focus contributions here' },
    { name: 'Spending Discipline',score: spendingScore,   weight: 10, status: 'Needs Work',        tip: 'Cut late-night & post-income splurges' },
    { name: 'Investment Habits',  score: investScore,     weight: 5,  status: 'Good Start',        tip: 'Keep SIP going — never skip it' },
    { name: 'Debt Level',         score: debtScore,       weight: 5,  status: 'Excellent',         tip: 'No debt — strong foundation' },
  ]

  const overallScore = Math.round(
    categories.reduce((s, c) => s + (c.score * c.weight / 100), 0)
  )

  let status = 'Critical', statusColor = 'red'
  if (overallScore >= 75) { status = 'Healthy'; statusColor = 'green' }
  else if (overallScore >= 55) { status = 'Improving'; statusColor = 'amber' }
  else if (overallScore >= 35) { status = 'Needs Work'; statusColor = 'amber' }

  res.json({
    overallScore,
    status,
    statusColor,
    categories,
    topWin: '66% savings rate this month — top 10% of earners',
    topFix: 'Emergency fund at 11 days — needs urgent top-up to 90 days',
    nextMilestone: { target: 25000, action: 'Top up emergency fund to ₹25,000', timeframe: '3–4 weeks' },
    weeklyChallenge: 'No spending between 10pm–8am this week. Save ₹1,200+ in 7 days.',
  })
})

// ─── Income Target Generator ──────────────────────────────────────────────────
app.post('/api/income-target', (req, res) => {
  const { month = 'Next Month' } = req.body || {}

  const fixedExpenses = USER.rent + 3923 + 5000  // rent + bills + SIP
  const variableExpenses = 8000  // food + transport + discretionary
  const goaMonthly = 5000
  const emergencyMonthly = 8000  // to build up faster
  const macbookMonthly = 4000

  const minimum     = fixedExpenses + variableExpenses * 0.6                              // survival
  const comfortable = fixedExpenses + variableExpenses + goaMonthly + emergencyMonthly    // goals on track
  const growth      = comfortable + macbookMonthly + 5000                                 // accelerated

  res.json({
    minimumTarget: Math.round(minimum),
    comfortableTarget: Math.round(comfortable),
    growthTarget: Math.round(growth),
    breakdown: [
      { category: 'Rent',             amount: USER.rent,         type: 'fixed' },
      { category: 'Bills & Utilities', amount: 3923,             type: 'fixed' },
      { category: 'SIP Investment',   amount: 5000,              type: 'investment' },
      { category: 'Food & Transport', amount: variableExpenses,  type: 'variable' },
      { category: 'Emergency Fund',   amount: emergencyMonthly,  type: 'goal' },
      { category: 'Goa Trip',         amount: goaMonthly,        type: 'goal' },
      { category: 'MacBook Savings',  amount: macbookMonthly,    type: 'goal' },
    ],
    dailyTarget:  Math.round(comfortable / 30),
    weeklyTarget: Math.round(comfortable / 4.3),
    projectsNeeded: {
      small:  Math.ceil(comfortable / 12000),
      medium: Math.ceil(comfortable / 30000),
      large:  Math.ceil(comfortable / 55000),
    },
    riskBuffer: Math.round(comfortable * 0.15),
    insight: `Your comfortable target is ${inr(Math.round(comfortable))} — achievable with 1 medium + 1 small project per month.`,
    strategies: [
      { strategy: 'Offer UX audit as a fixed-price package (₹15k)',   potentialIncrease: 15000, effort: 'low'    },
      { strategy: 'Get 1 monthly retainer client (₹20k–30k/month)',   potentialIncrease: 25000, effort: 'medium' },
      { strategy: 'Add motion design to service offerings',            potentialIncrease: 10000, effort: 'medium' },
      { strategy: 'Teach UX on Udemy / YouTube (passive)',            potentialIncrease: 8000,  effort: 'high'   },
    ],
  })
})

// ─── Safety Mode ─────────────────────────────────────────────────────────────
app.post('/api/safety-mode', (req, res) => {
  const { currentIncome = 0, lastMonthIncome = 18000 } = req.body || {}
  const cur = parseFloat(currentIncome)
  const last = parseFloat(lastMonthIncome)

  const dropPercent = last > 0 ? Math.round(((last - cur) / last) * 100) : 100
  const shouldActivate = dropPercent > 30 || cur < USER.monthlyExpenses * 0.7

  const emergencyBudget = Math.round(USER.monthlyExpenses * 0.65)
  const survivabilityDays = Math.round((USER.emergencyFund + cur) / (USER.monthlyExpenses / 30))

  res.json({
    shouldActivate,
    dropPercent: Math.max(0, dropPercent),
    emergencyBudget,
    cutItems: [
      { item: 'Food & Dining',        currentSpend: 7572, emergencyBudget: 3500,  saving: 4072 },
      { item: 'Shopping / Impulse',   currentSpend: 7699, emergencyBudget: 0,     saving: 7699 },
      { item: 'Entertainment / Subs', currentSpend: 1668, emergencyBudget: 649,   saving: 1019 },
      { item: 'Transport',            currentSpend: 450,  emergencyBudget: 300,   saving: 150  },
      { item: 'Cancel Zombie Subs',   currentSpend: 519,  emergencyBudget: 0,     saving: 519  },
    ],
    pauseGoals:    ['💻 MacBook Pro savings', '🏖️ Goa Trip top-ups'],
    continueGoals: ['📈 SIP (keep — do not break compounding)', '🛡️ Emergency Fund (priority)'],
    survivabilityDays,
    criticalActions: [
      { action: 'Cancel FitTrack Pro & Notion Pro',        reason: 'Save ₹519/month instantly — 5 minutes',                urgency: 'immediate'  },
      { action: 'Switch to cooking at home this week',     reason: 'Cuts food spend from ₹7,572 → ₹3,500 this month',      urgency: 'immediate'  },
      { action: 'Message 3 past clients for new projects', reason: 'Fastest path to income recovery for a freelancer',     urgency: 'this-week'  },
      { action: 'Post availability on LinkedIn & Toptal',  reason: 'Increases inbound client chances within 2 weeks',      urgency: 'this-week'  },
      { action: 'Pause MacBook savings contribution',      reason: 'Free up ₹4,000/month for essentials',                  urgency: 'this-month' },
    ],
    incomeRecoveryTips: [
      { tip: 'Offer a quick UX audit package to past clients', potentialIncome: 15000, timeframe: '1–2 weeks' },
      { tip: 'List services on Fiverr / Toptal / Contra',       potentialIncome: 20000, timeframe: '2–4 weeks' },
      { tip: 'Reach out to startup founders on LinkedIn',        potentialIncome: 30000, timeframe: '3–5 weeks' },
    ],
    message: shouldActivate
      ? `Income is down ${dropPercent}% — Safety Mode activated. Pause non-essentials, reach out to past clients today.`
      : `You're doing fine this month. Keep your Salary Architect running and stick to your weekly budget.`,
  })
})

app.listen(PORT, () => {
  console.log(`\n✅ FinCoach FREE server running on http://localhost:${PORT}`)
  console.log(`   Mode: No API key required — all logic runs locally`)
  console.log(`   Ready to use immediately!\n`)
})
