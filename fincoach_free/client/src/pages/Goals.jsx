import { useState } from 'react'
import { Plus, Trash2, Check, AlertCircle } from 'lucide-react'
import { GOALS, SUBSCRIPTIONS } from '../data/mockData.js'
import { inr, goalPct, daysLeft } from '../utils/calc.js'

const GoalJar = ({ g }) => {
  const pct     = parseFloat(goalPct(g))
  const dl      = daysLeft(g.deadline)
  const monthly = Math.max(0, (g.target - g.current) / Math.max(1, dl/30))

  return (
    <div className="card" style={{ padding:22, position:'relative', overflow:'hidden' }}>
      {/* liquid fill */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:`${pct}%`, background:`linear-gradient(to top, ${g.color}18, ${g.color}06)`, transition:'height 1s ease', borderRadius:'0 0 14px 14px' }} />
      <div style={{ position:'relative', zIndex:1 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
          <div style={{ fontSize:34 }}>{g.emoji}</div>
          <span className={dl > 60 ? 'badge badge-green' : 'badge badge-amber'}>
            {dl > 0 ? `${dl}d left` : 'Overdue'}
          </span>
        </div>
        <div style={{ fontFamily:'Outfit', fontWeight:800, fontSize:17, marginBottom:10 }}>{g.name}</div>

        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
          <div>
            <div style={{ fontFamily:'DM Mono', fontSize:20, fontWeight:600, color:g.color }}>{inr(g.current)}</div>
            <div style={{ fontSize:11, color:'var(--text-3)' }}>of {inr(g.target)}</div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontFamily:'DM Mono', fontSize:20, fontWeight:600 }}>{pct}%</div>
            <div style={{ fontSize:11, color:'var(--text-3)' }}>funded</div>
          </div>
        </div>

        <div className="progress" style={{ marginBottom:10, height:7 }}>
          <div className="progress-bar" style={{ width:`${pct}%`, background:`linear-gradient(90deg,${g.color},${g.color}88)` }} />
        </div>

        <div style={{ display:'flex', justifyContent:'space-between', fontSize:11 }}>
          <span style={{ color:'var(--text-3)' }}>{inr(g.target - g.current)} remaining</span>
          <span style={{ color: monthly < 5000 ? 'var(--green)' : 'var(--amber)', fontWeight:700 }}>
            Need {inr(monthly)}/mo
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Goals() {
  const [cancelled, setCancelled] = useState([])
  const [kept, setKept]           = useState([])

  const active   = SUBSCRIPTIONS.filter(s => !cancelled.includes(s.name) && !kept.includes(s.name))
  const zombies  = active.filter(s => s.forgotten)
  const wasted   = zombies.reduce((a,s) => a+s.amount, 0)
  const totalSub = active.reduce((a,s) => a+s.amount, 0)

  return (
    <div style={{ maxWidth:1080 }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontFamily:'Outfit', fontWeight:900, fontSize:30, marginBottom:6 }}>
          🎯 Goals & <span className="text-gold">Subscription Graveyard</span>
        </h1>
        <p style={{ color:'var(--text-2)', fontSize:14 }}>Track your progress and kill the subscriptions quietly draining your money.</p>
      </div>

      {/* Goal Jars */}
      <div style={{ marginBottom:32 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:17 }}>🫙 Goal Jars</div>
          <button className="btn btn-ghost btn-sm" style={{ display:'flex', alignItems:'center', gap:6 }}>
            <Plus size={13}/> Add Goal
          </button>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }} className="stagger">
          {GOALS.map(g => <GoalJar key={g.id} g={g} />)}
        </div>
      </div>

      {/* Subscription Graveyard */}
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
          <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:17 }}>💀 Subscription Graveyard</div>
          {zombies.length > 0 && <span className="badge badge-red">{zombies.length} zombies</span>}
        </div>

        {zombies.length > 0 && (
          <div style={{ marginBottom:14, padding:'13px 16px', background:'var(--red-dim)', border:'1px solid rgba(240,80,104,.25)', borderRadius:11, display:'flex', gap:11, alignItems:'flex-start' }}>
            <AlertCircle size={18} color="var(--red)" style={{ flexShrink:0, marginTop:1 }} />
            <div>
              <div style={{ fontWeight:700, fontSize:13, color:'var(--red)', marginBottom:2 }}>
                Paying {inr(wasted)}/month for {zombies.length} apps you haven't used in months
              </div>
              <div style={{ fontSize:12, color:'var(--text-2)' }}>
                That's {inr(wasted*12)}/year vanishing silently. Cancel to free up instant savings.
              </div>
            </div>
          </div>
        )}

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:14 }}>
          {active.map(s => (
            <div key={s.name} style={{
              padding:'17px 18px',
              background: s.forgotten ? 'rgba(240,80,104,.06)' : 'var(--bg-card)',
              border:`1px solid ${s.forgotten ? 'rgba(240,80,104,.22)' : 'var(--border)'}`,
              borderRadius:12, transition:'all .18s',
            }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ width:36, height:36, borderRadius:10, background: s.forgotten ? 'rgba(240,80,104,.12)' : 'rgba(255,255,255,.06)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>{s.logo}</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13 }}>{s.name}</div>
                    <div style={{ fontSize:11, color: s.daysUnused > 30 ? 'var(--red)' : 'var(--text-3)' }}>
                      {s.daysUnused === 0 ? 'Used today' : s.daysUnused === 1 ? 'Used yesterday' : `Unused ${s.daysUnused} days`}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontFamily:'DM Mono', fontWeight:700, fontSize:16, color: s.forgotten ? 'var(--red)' : 'var(--text)' }}>{inr(s.amount)}</div>
                  <div style={{ fontSize:10, color:'var(--text-3)' }}>/month</div>
                </div>
              </div>

              {s.forgotten && (
                <div style={{ marginBottom:10, padding:'5px 9px', background:'rgba(240,80,104,.1)', borderRadius:7, fontSize:11, color:'var(--red)', fontWeight:700 }}>
                  💀 Zombie — {inr(s.amount*12)}/year wasted
                </div>
              )}

              <div style={{ display:'flex', gap:7 }}>
                <button onClick={() => setCancelled(p=>[...p,s.name])} className={s.forgotten ? 'btn btn-danger btn-sm' : 'btn btn-ghost btn-sm'} style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:5 }}>
                  <Trash2 size={11}/> Cancel
                </button>
                <button onClick={() => setKept(p=>[...p,s.name])} className="btn btn-ghost btn-sm">Keep</button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'13px 17px', background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:11 }}>
          <span style={{ fontSize:13, color:'var(--text-2)' }}>
            {active.length} active subscriptions · Monthly: <strong style={{ fontFamily:'DM Mono', color:'var(--gold)' }}>{inr(totalSub)}</strong>
          </span>
          <span style={{ fontSize:12, color:'var(--text-3)' }}>Annual: <strong style={{ fontFamily:'DM Mono', color:'var(--gold)' }}>{inr(totalSub*12)}</strong></span>
        </div>

        {cancelled.length > 0 && (
          <div style={{ marginTop:10, padding:'11px 15px', background:'var(--green-dim)', border:'1px solid rgba(31,214,160,.25)', borderRadius:11, display:'flex', alignItems:'center', gap:9, animation:'fadeUp .3s ease' }}>
            <Check size={15} color="var(--green)"/>
            <span style={{ fontSize:13, color:'var(--green)', fontWeight:600 }}>
              Cancelled {cancelled.length} subscription{cancelled.length>1?'s':''} — saving {inr(cancelled.reduce((a,n)=>{const s=SUBSCRIPTIONS.find(x=>x.name===n);return a+(s?.amount||0)},0))}/month 🎉
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
