import { useState } from 'react'
import { X, Check, ChevronDown, ChevronUp } from 'lucide-react'
import { allocate, inr } from '../utils/calc.js'

export default function SalaryArchitect({ amount, onDismiss }) {
  const [accepted, setAccepted] = useState(false)
  const [open, setOpen]         = useState(true)
  const buckets                 = allocate(amount)

  if (accepted) return (
    <div style={{ padding:'14px 18px', background:'var(--green-dim)', border:'1px solid rgba(31,214,160,.28)', borderRadius:11, display:'flex', alignItems:'center', gap:10 }}>
      <Check size={18} color="var(--green)" />
      <div style={{ flex:1 }}>
        <span style={{ fontWeight:700, fontSize:13, color:'var(--green)' }}>Salary Architect Active</span>
        <span style={{ fontSize:13, color:'var(--text-3)', marginLeft:8 }}>{inr(amount)} distributed across 5 buckets.</span>
      </div>
      <button onClick={onDismiss} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-3)', padding:4 }}><X size={15}/></button>
    </div>
  )

  return (
    <div className="card-glow">
      {/* Header */}
      <div style={{ padding:'18px 22px', background:'linear-gradient(135deg,rgba(240,192,64,.09),rgba(240,192,64,.02))', borderRadius:'14px 14px 0 0', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <div style={{ width:40, height:40, borderRadius:11, background:'linear-gradient(135deg,#f0c040,#e8a820)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:19 }}>💰</div>
          <div>
            <div style={{ fontFamily:'Outfit', fontWeight:800, fontSize:17, color:'var(--gold)' }}>Salary Architect Activated</div>
            <div style={{ fontSize:12, color:'var(--text-3)' }}>{inr(amount)} received — AI has built your smart allocation plan</div>
          </div>
        </div>
        <div style={{ display:'flex', gap:6 }}>
          <button onClick={() => setOpen(o=>!o)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-3)', padding:6 }}>{open ? <ChevronUp size={17}/> : <ChevronDown size={17}/>}</button>
          <button onClick={onDismiss}             style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-3)', padding:6 }}><X size={17}/></button>
        </div>
      </div>

      {open && (
        <div style={{ padding:22 }}>
          {/* Allocation bar */}
          <div style={{ display:'flex', height:7, borderRadius:4, overflow:'hidden', gap:1.5, marginBottom:20 }}>
            {buckets.map((b,i) => <div key={i} style={{ flex:b.pct, background:b.color }} />)}
          </div>

          {/* Buckets */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:10, marginBottom:18 }}>
            {buckets.map((b,i) => (
              <div key={i} style={{ padding:'14px 11px', background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.05)', borderRadius:11, textAlign:'center', borderTop:`3px solid ${b.color}`, animation:`fadeUp .4s ease ${i*.07}s both` }}>
                <div style={{ fontSize:22, marginBottom:5 }}>{b.emoji}</div>
                <div style={{ fontFamily:'DM Mono', fontWeight:700, fontSize:16, color:b.color, marginBottom:1 }}>{inr(b.amt)}</div>
                <div style={{ fontSize:10, fontWeight:800, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'.04em', marginBottom:5 }}>{b.pct}%</div>
                <div style={{ fontSize:11, fontWeight:700, color:'var(--text)', marginBottom:4 }}>{b.label}</div>
                <div style={{ fontSize:10, color:'var(--text-3)', lineHeight:1.4 }}>{b.desc}</div>
                <div style={{ marginTop:7, fontSize:10, color:b.color, fontWeight:700 }}>{b.tag}</div>
              </div>
            ))}
          </div>

          <div style={{ padding:'12px 15px', background:'rgba(240,192,64,.06)', border:'1px solid rgba(240,192,64,.18)', borderRadius:10, fontSize:13, color:'var(--text-2)', lineHeight:1.65, marginBottom:16 }}>
            💡 <strong style={{ color:'var(--gold)' }}>Why Weekly Salary Pool?</strong> By releasing {inr(Math.round(amount*.30/4))}/week instead of {inr(amount*.30)} at once, your brain stops seeing the lump sum — so you stop spending as if it'll never run out. Highest single habit change for irregular earners.
          </div>

          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-primary" style={{ flex:1 }} onClick={() => setAccepted(true)}>✅ Accept This Plan</button>
            <button className="btn btn-ghost">Customize</button>
          </div>
        </div>
      )}
    </div>
  )
}
