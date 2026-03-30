import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { MONTHLY, RISKS, SPEND_PIE, HISTORY, EMOTION, TRANSACTIONS, USER } from '../data/mockData.js'
import { inr, inrK, burnRate, savingsRate, netSaved, emergencyDays } from '../utils/calc.js'
import SalaryArchitect from '../components/SalaryArchitect.jsx'
import { getWeeklyReport } from '../services/api.js'

const Stat = ({ label, val, sub, color, icon, up }) => (
  <div className="card" style={{ padding:20, position:'relative', overflow:'hidden' }}>
    <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:color, borderRadius:'14px 14px 0 0' }} />
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
      <div style={{ fontSize:11, color:'var(--text-3)', fontWeight:700, textTransform:'uppercase', letterSpacing:'.06em' }}>{label}</div>
      <div style={{ fontSize:20 }}>{icon}</div>
    </div>
    <div style={{ fontFamily:'DM Mono', fontWeight:500, fontSize:25, color, marginBottom:3 }}>{val}</div>
    <div style={{ fontSize:12, color:'var(--text-3)' }}>{sub}</div>
    {up !== undefined && (
      <div style={{ display:'flex', alignItems:'center', gap:4, marginTop:7 }}>
        {up ? <TrendingUp size={11} color="var(--green)" /> : <TrendingDown size={11} color="var(--red)" />}
        <span style={{ fontSize:11, color: up ? 'var(--green)' : 'var(--red)' }}>{up ? 'Up' : 'Down'} vs last month</span>
      </div>
    )}
  </div>
)

const CTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'var(--bg-card-2)', border:'1px solid rgba(240,192,64,.25)', borderRadius:10, padding:'10px 14px' }}>
      <div style={{ fontSize:11, color:'var(--text-3)', marginBottom:5 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ fontSize:13, fontFamily:'DM Mono', color:p.fill || p.color }}>{p.name}: {inr(p.value)}</div>
      ))}
    </div>
  )
}

export default function Dashboard({ dna }) {
  const [showArch, setShowArch] = useState(true)
  const [report, setReport]     = useState('')
  const [loadingReport, setLoadingReport] = useState(false)

  useEffect(() => {
    setLoadingReport(true)
    getWeeklyReport().then(r => { setReport(r); setLoadingReport(false) }).catch(() => setLoadingReport(false))
  }, [])

  const recentTxns = TRANSACTIONS.slice(0, 9)
  const emoIcon = { 'late-night':'🌙', 'weekend':'🎉', 'post-income':'⚡' }

  return (
    <div style={{ maxWidth:1140 }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
        <div>
          <div style={{ fontSize:12, color:'var(--text-3)', marginBottom:4 }}>Welcome back ☀️</div>
          <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:30, lineHeight:1 }}>
            Hey, <span className="text-gold">Priya</span> 👋
          </h1>
          <div style={{ fontSize:14, color:'var(--text-2)', marginTop:6 }}>
            ₹55,000 received today. <strong style={{ color:'var(--gold)' }}>Salary Architect</strong> is ready ⚡
          </div>
        </div>
        <Link to="/simulator">
          <button className="btn btn-outline" style={{ fontSize:13 }}>
            <TrendingUp size={14} /> Future Simulator
          </button>
        </Link>
      </div>

      {/* Salary Architect */}
      {showArch && <div style={{ marginBottom:22 }}><SalaryArchitect amount={55000} onDismiss={() => setShowArch(false)} /></div>}

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:20 }} className="stagger">
        <Stat label="Monthly Income" val={inr(MONTHLY.now.income)} sub="Received today"        color="var(--green)" icon="💰" up={true}  />
        <Stat label="Total Spent"    val={inr(MONTHLY.now.spent)}  sub={`${burnRate()}% of income`} color="var(--gold)"  icon="💸" up={false} />
        <Stat label="Net Saved"      val={inr(netSaved())}         sub={`${savingsRate()}% rate`}   color="var(--green)" icon="🏦" up={true}  />
        <Stat label="Emergency Fund" val={`${emergencyDays()} days`} sub={inr(USER.emergencyFund)} color={emergencyDays()<30?'var(--red)':'var(--green)'} icon="🛡️" />
      </div>

      {/* Agent Quick Access */}
      <div style={{ marginBottom:16 }}>
        <div style={{ fontSize:12, color:'var(--text-3)', fontWeight:700, textTransform:'uppercase', letterSpacing:'.07em', marginBottom:10 }}>⚡ Agentic Tools</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:10 }}>
          {[
            { to:'/affordability', icon:'🛒', label:'Buy Check',     sub:'Before you spend', color:'var(--amber)'  },
            { to:'/income',        icon:'📊', label:'Income Intel',  sub:'Stability & targets', color:'var(--violet)' },
            { to:'/tax',           icon:'🧾', label:'Tax Planner',   sub:'Save on taxes', color:'var(--green)'  },
            { to:'/health',        icon:'🏆', label:'Health Score',  sub:'Full report', color:'var(--gold)'   },
            { to:'/safety',        icon:'🔔', label:'Safety Mode',   sub:'Low income alert', color:'var(--red)'    },
          ].map(a => (
            <Link key={a.to} to={a.to} style={{ textDecoration:'none' }}>
              <div className="card" style={{ padding:'14px 12px', cursor:'pointer', transition:'all .18s', borderTop:`2px solid ${a.color}` }}
                onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
                onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}>
                <div style={{ fontSize:22, marginBottom:7 }}>{a.icon}</div>
                <div style={{ fontWeight:700, fontSize:12, marginBottom:2 }}>{a.label}</div>
                <div style={{ fontSize:10, color:'var(--text-3)' }}>{a.sub}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.6fr', gap:16, marginBottom:16 }}>
        {/* Pie */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:15, marginBottom:16 }}>Spending Breakdown</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={SPEND_PIE} cx="50%" cy="50%" innerRadius={48} outerRadius={76} dataKey="value" paddingAngle={3}>
                {SPEND_PIE.map((e,i) => <Cell key={i} fill={e.color} stroke="var(--bg-card)" strokeWidth={2} />)}
              </Pie>
              <Tooltip formatter={v => inr(v)} contentStyle={{ background:'var(--bg-card-2)', border:'1px solid rgba(240,192,64,.25)', borderRadius:10 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:5, marginTop:8 }}>
            {SPEND_PIE.map(c => (
              <div key={c.name} style={{ display:'flex', alignItems:'center', gap:6, fontSize:11 }}>
                <div style={{ width:7, height:7, borderRadius:'50%', background:c.color, flexShrink:0 }} />
                <span style={{ color:'var(--text-2)' }}>{c.name}</span>
                <span style={{ fontFamily:'DM Mono', fontSize:10, color:'var(--text-3)', marginLeft:'auto' }}>{inrK(c.value)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar chart */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:15 }}>Income vs Spending — 4 Months</div>
            <span className="badge badge-amber">Irregular Pattern</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={HISTORY} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" />
              <XAxis dataKey="month" tick={{ fill:'var(--text-3)', fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => inrK(v)} tick={{ fill:'var(--text-3)', fontSize:11 }} axisLine={false} tickLine={false} width={48} />
              <Tooltip content={<CTip />} />
              <Bar dataKey="income" name="Income" fill="var(--green)" radius={[4,4,0,0]} fillOpacity={.8} />
              <Bar dataKey="spent"  name="Spent"  fill="var(--red)"   radius={[4,4,0,0]} fillOpacity={.7} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ fontSize:12, color:'var(--text-3)', marginTop:8 }}>⚠️ Zero income for 2 consecutive months — classic feast-or-famine pattern.</div>
        </div>
      </div>

      {/* Row 3 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
        {/* Risk monitor */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
            <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:15 }}>🔴 Live Risk Monitor</div>
            <span className="badge badge-red">2 High</span>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
            {RISKS.map(r => (
              <div key={r.id} style={{
                padding:'11px 14px', borderRadius:10,
                background: r.level==='high' ? 'var(--red-dim)' : 'var(--amber-dim)',
                border:`1px solid ${r.level==='high' ? 'rgba(240,80,104,.22)' : 'rgba(248,146,58,.22)'}`,
                display:'flex', gap:10, alignItems:'flex-start',
              }}>
                <span style={{ fontSize:17, flexShrink:0 }}>{r.icon}</span>
                <div>
                  <div style={{ fontWeight:700, fontSize:12, color: r.level==='high' ? 'var(--red)' : 'var(--amber)', marginBottom:2 }}>{r.title}</div>
                  <div style={{ fontSize:11, color:'var(--text-3)', lineHeight:1.5 }}>{r.msg}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emotion detector */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:15, marginBottom:4 }}>😤 Emotion Spending Detector</div>
          <div style={{ fontSize:12, color:'var(--text-3)', marginBottom:14 }}>Spending triggers identified this month</div>
          {Object.entries(EMOTION).map(([k,e]) => (
            <div key={k} style={{ marginBottom:12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                <span style={{ fontSize:12, color:'var(--text-2)' }}>{e.label}</span>
                <span style={{ fontSize:12, fontFamily:'DM Mono', color:e.color }}>{inr(e.total)}</span>
              </div>
              <div className="progress">
                <div className="progress-bar" style={{ width:`${e.pct}%`, background:e.color }} />
              </div>
              <div style={{ fontSize:11, color:'var(--text-3)', marginTop:2 }}>{e.pct}% of spending</div>
            </div>
          ))}
          <div style={{ marginTop:4, padding:'10px 12px', background:'rgba(168,127,255,.08)', border:'1px solid rgba(168,127,255,.2)', borderRadius:9, fontSize:12, color:'var(--text-2)', lineHeight:1.6 }}>
            🌙 <strong style={{ color:'var(--violet)' }}>Late-night spending costs ₹4,834/month — ₹58k/year.</strong>
          </div>
        </div>
      </div>

      {/* Row 4 — AI weekly report + transactions */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:16 }}>
        {/* Weekly AI report */}
        <div className="card-gold" style={{ padding:22 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
            <div style={{ width:30, height:30, borderRadius:9, background:'linear-gradient(135deg,#f0c040,#e8a820)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15 }}>💎</div>
            <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:15 }}>AI Weekly Report</div>
          </div>
          {loadingReport ? (
            <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
              {[100,85,70].map(w => <div key={w} className="shimmer" style={{ height:13, borderRadius:4, width:`${w}%` }} />)}
            </div>
          ) : (
            <div style={{ fontSize:13, color:'var(--text-2)', lineHeight:1.75, fontStyle:'italic' }}>
              {report || 'Loading your weekly coaching summary…'}
            </div>
          )}
        </div>

        {/* Recent transactions */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:15, marginBottom:14 }}>Recent Transactions</div>
          <div>
            {recentTxns.map((t, i) => (
              <div key={t.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 0', borderBottom: i < recentTxns.length-1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{
                  width:32, height:32, borderRadius:9, flexShrink:0,
                  background: t.type==='credit' ? 'var(--green-dim)' : t.emo ? 'var(--violet-dim)' : 'rgba(255,255,255,.04)',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:14,
                }}>
                  {t.type==='credit' ? '💰' : t.forgotten ? '💀' : t.emo ? emoIcon[t.emo] || '💸' : '💳'}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:500, fontSize:12, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{t.desc}</div>
                  <div style={{ fontSize:10, color:'var(--text-3)', marginTop:1 }}>
                    {new Date(t.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'})} · {t.time}
                    {t.emo && <span style={{ color:'var(--violet)', marginLeft:6 }}>• {t.emo.replace('-',' ')}</span>}
                    {t.forgotten && <span style={{ color:'var(--red)', marginLeft:6 }}>• forgotten sub</span>}
                  </div>
                </div>
                <div style={{ fontFamily:'DM Mono', fontWeight:500, fontSize:13, color: t.type==='credit' ? 'var(--green)' : 'var(--text)', flexShrink:0 }}>
                  {t.type==='credit' ? '+' : '-'}{inr(Math.abs(t.amount))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}