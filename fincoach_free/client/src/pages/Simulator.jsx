import { useState, useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Sliders, RotateCcw } from 'lucide-react'
import { projectSavings, inr, inrK } from '../utils/calc.js'
import { MONTHLY, GOALS } from '../data/mockData.js'

const CTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'var(--bg-card-2)', border:'1px solid rgba(240,192,64,.25)', borderRadius:10, padding:'10px 14px', minWidth:190 }}>
      <div style={{ fontSize:11, color:'var(--text-3)', marginBottom:7, fontWeight:600 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display:'flex', justifyContent:'space-between', gap:16, fontSize:12, marginBottom:3, color:p.color }}>
          <span>{p.name}</span>
          <span style={{ fontFamily:'DM Mono' }}>{inr(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

const Slider = ({ label, emoji, value, onChange, min=0, max=50, step=5, display, color, impact }) => {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="card" style={{ padding:'17px 18px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:18 }}>{emoji}</span>
          <span style={{ fontWeight:600, fontSize:13 }}>{label}</span>
        </div>
        <span style={{ fontFamily:'DM Mono', fontWeight:700, fontSize:18, color }}>{display(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width:'100%', background:`linear-gradient(to right, ${color} 0%, ${color} ${pct}%, rgba(255,255,255,.1) ${pct}%, rgba(255,255,255,.1) 100%)` }}
      />
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
        <span style={{ fontSize:10, color:'var(--text-3)' }}>No change</span>
        <span style={{ fontSize:10, color:'var(--text-3)' }}>Max</span>
      </div>
      {value > min && (
        <div style={{ marginTop:9, padding:'7px 11px', background:`${color}18`, borderRadius:8, fontSize:12, color, fontWeight:500, animation:'fadeIn .3s ease' }}>
          {impact(value)}
        </div>
      )}
    </div>
  )
}

export default function Simulator() {
  const [food,  setFood]  = useState(0)
  const [imp,   setImp]   = useState(0)
  const [ent,   setEnt]   = useState(0)
  const [extra, setExtra] = useState(0)

  const data    = useMemo(() => projectSavings({ food, impulse:imp, entertainment:ent, extra }), [food,imp,ent,extra])
  const changed = food>0 || imp>0 || ent>0 || extra>0
  const diff    = data[11].improved - data[11].current

  const reset = () => { setFood(0); setImp(0); setEnt(0); setExtra(0) }

  return (
    <div style={{ maxWidth:1080 }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:30, marginBottom:6 }}>🔮 Future Self <span className="text-gold">Simulator</span></h1>
        <p style={{ color:'var(--text-2)', fontSize:14 }}>Move the sliders to see how small habit changes compound into dramatically different financial futures over 12 months.</p>
      </div>

      {/* Three futures */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:20 }} className="stagger">
        {[
          { label:'🔴 Status Quo',      val:data[11].current,  sub:'Nothing changes',           color:'var(--red)'  },
          { label:'🟡 Your Plan',        val:data[11].improved, sub:changed?`+${inr(diff)} better`:'Adjust sliders ↓', color:'var(--gold)' },
          { label:'🟢 Optimal Path',     val:data[11].optimal,  sub:'35% savings rate',          color:'var(--green)'},
        ].map(c => (
          <div key={c.label} className="card" style={{ padding:18, borderTop:`3px solid ${c.color}` }}>
            <div style={{ fontSize:12, color:'var(--text-3)', marginBottom:7 }}>{c.label}</div>
            <div style={{ fontFamily:'DM Mono', fontWeight:600, fontSize:24, color:c.color, marginBottom:3 }}>{inr(c.val)}</div>
            <div style={{ fontSize:12, color:'var(--text-2)' }}>{c.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:16, marginBottom:20 }}>
        {/* Chart */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:15, marginBottom:16 }}>12-Month Savings Projection</div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data} margin={{ top:5, right:5, bottom:5, left:10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" />
              <XAxis dataKey="month" tick={{ fill:'var(--text-3)', fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v=>inrK(v)} tick={{ fill:'var(--text-3)', fontSize:11 }} axisLine={false} tickLine={false} width={50} />
              <Tooltip content={<CTip />} />
              <Line type="monotone" dataKey="current"  name="Status Quo" stroke="var(--red)"   strokeWidth={2} dot={false} strokeDasharray="4 4" />
              <Line type="monotone" dataKey="improved" name="Your Plan"   stroke="var(--gold)"  strokeWidth={changed?3:1.5} dot={false} opacity={changed?1:.4} />
              <Line type="monotone" dataKey="optimal"  name="Optimal"     stroke="var(--green)" strokeWidth={2} dot={false} strokeDasharray="6 3" />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display:'flex', gap:18, justifyContent:'center', marginTop:10 }}>
            {[['var(--red)','Status Quo'],['var(--gold)','Your Plan'],['var(--green)','Optimal']].map(([c,l]) => (
              <div key={l} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'var(--text-2)' }}>
                <div style={{ width:18, height:2, background:c, borderRadius:1 }} />
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* Goal impact */}
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:14, marginBottom:14 }}>📊 Goal Impact</div>
          {GOALS.map(g => (
            <div key={g.id} style={{ marginBottom:14, paddingBottom:14, borderBottom:'1px solid var(--border)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                <span style={{ fontSize:12 }}>{g.emoji} {g.name}</span>
                <span style={{ fontSize:11, fontFamily:'DM Mono', color:'var(--text-3)' }}>{((g.current/g.target)*100).toFixed(0)}%</span>
              </div>
              <div className="progress">
                <div className="progress-bar" style={{ width:`${(g.current/g.target)*100}%`, background:g.color }} />
              </div>
              <div style={{ fontSize:11, color:'var(--text-3)', marginTop:3 }}>{inr(g.current)} / {inr(g.target)}</div>
            </div>
          ))}
          {changed && (
            <div style={{ padding:'10px 12px', background:'var(--green-dim)', border:'1px solid rgba(31,214,160,.25)', borderRadius:9, fontSize:12, color:'var(--green)', fontWeight:600, animation:'scaleIn .3s ease' }}>
              +{inr(diff)} saved over 12 months with your adjustments
            </div>
          )}
        </div>
      </div>

      {/* Sliders */}
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:14 }}>
          <Sliders size={15} color="var(--gold)" />
          <span style={{ fontFamily:'Outfit', fontWeight:700, fontSize:16 }}>Habit Levers</span>
          {changed && (
            <button onClick={reset} className="btn btn-ghost btn-sm" style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:5 }}>
              <RotateCcw size={11} /> Reset
            </button>
          )}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12 }}>
          <Slider label="Reduce Food & Dining" emoji="🍜" value={food} onChange={setFood} color="#f0c040"
            display={v=>`${v}%`} impact={v=>`Save ${inr(Math.round(MONTHLY.now.cats.food*v/100))}/month — ${inr(Math.round(MONTHLY.now.cats.food*v/100*12))}/year`} />
          <Slider label="Cut Impulse Buys" emoji="⚡" value={imp} onChange={setImp} color="var(--red)"
            display={v=>`${v}%`} impact={v=>`Eliminate ${inr(Math.round(MONTHLY.now.cats.impulse*v/100))}/month in impulse spending`} />
          <Slider label="Reduce Entertainment" emoji="🎮" value={ent} onChange={setEnt} color="var(--violet)"
            display={v=>`${v}%`} impact={v=>`Save ${inr(Math.round(MONTHLY.now.cats.entertainment*v/100))}/month on subscriptions`} />
          <Slider label="Extra Monthly Savings" emoji="💰" value={extra} onChange={setExtra} min={0} max={10000} step={500} color="var(--green)"
            display={v=>inr(v)} impact={v=>`${inr(v)}/month → ${inr(v*12)} extra in 12 months`} />
        </div>
      </div>
    </div>
  )
}
