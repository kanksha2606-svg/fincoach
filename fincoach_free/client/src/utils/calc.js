import { MONTHLY, USER, GOALS } from '../data/mockData'

export const inr = (n) => '₹' + Math.abs(Number(n)).toLocaleString('en-IN')
export const inrK = (n) => Math.abs(n) >= 1000 ? '₹' + (Math.abs(n)/1000).toFixed(1) + 'k' : inr(n)

export const burnRate    = () => ((MONTHLY.now.spent / MONTHLY.now.income) * 100).toFixed(1)
export const savingsRate = () => (((MONTHLY.now.income - MONTHLY.now.spent) / MONTHLY.now.income)*100).toFixed(1)
export const netSaved    = () => MONTHLY.now.income - MONTHLY.now.spent
export const emergencyDays = () => {
  const daily = MONTHLY.now.spent / 30
  return Math.floor(USER.emergencyFund / daily)
}

export const goalPct = (g) => Math.min(100, ((g.current / g.target) * 100)).toFixed(1)
export const daysLeft = (dl) => Math.ceil((new Date(dl) - new Date()) / 86400000)

export const allocate = (amount) => [
  { label:'Bills Buffer',     emoji:'🏠', pct:20, amt:amount*.20, desc:`${inr(amount*.20/45)}/day — 45 days covered`, color:'#60a5fa', tag:'✅ Secured' },
  { label:'Weekly Salary Pool',emoji:'📅', pct:30, amt:amount*.30, desc:`${inr(amount*.30/4)}/week for 4 weeks`,      color:'#f0c040', tag:'✅ Structured' },
  { label:'Emergency Shield', emoji:'🛡️', pct:20, amt:amount*.20, desc:'11 days → 34 days runway',                   color:'#1fd6a0', tag:'⬆️ Growing' },
  { label:'Goal: Goa Trip',   emoji:'🏖️', pct:15, amt:amount*.15, desc:'43% → 71% funded',                           color:'#a87fff', tag:'🎯 On track' },
  { label:'Guilt-Free Spend', emoji:'🎉', pct:15, amt:amount*.15, desc:'Enjoy — no guilt, no tracking',              color:'#f8923a', tag:'✨ Yours' },
]

export const projectSavings = (reductions = {}) => {
  const { food=0, impulse=0, entertainment=0, extra=0 } = reductions
  const c  = MONTHLY.now
  const baseSave  = c.income - c.spent
  const adjSave   = baseSave + c.cats.food*(food/100) + c.cats.impulse*(impulse/100) + c.cats.entertainment*(entertainment/100) + extra
  const bestSave  = c.income * .35

  return Array.from({length:12}, (_,i) => ({
    month: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],
    current:  Math.max(0, USER.balance + baseSave  * (i+1)),
    improved: Math.max(0, USER.balance + adjSave   * (i+1)),
    optimal:  Math.max(0, USER.balance + bestSave  * (i+1)),
  }))
}
