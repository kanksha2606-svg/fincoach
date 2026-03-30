import { useState } from 'react'
import { Search, AlertTriangle, CheckCircle, Clock, Lightbulb } from 'lucide-react'
import { checkAffordability } from '../services/api.js'
import { inr } from '../utils/calc.js'

const QUICK_ITEMS = [
  { label: '📱 iPhone 16', price: 79999 },
  { label: '💻 MacBook Air', price: 99900 },
  { label: '🚗 Used Car', price: 450000 },
  { label: '📷 Camera', price: 65000 },
  { label: '🛵 Scooter', price: 85000 },
  { label: '📺 Smart TV', price: 35000 },
]

export default function AffordabilityAgent() {
  const [item, setItem] = useState('')
  const [price, setPrice] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const analyze = async (qi, qp) => {
    const i = qi || item; const p = parseFloat(qp || price)
    if (!i.trim() || !p || p <= 0) { setError('Enter item name and a valid price'); return }
    setError(''); setLoading(true); setResult(null)
    try { const d = await checkAffordability(i, p); setResult(d) }
    catch { setError('Analysis failed. Please try again.') }
    finally { setLoading(false) }
  }

  const vcfg = {
    yes:  { color:'var(--green)', icon:<CheckCircle size={22}/>, bg:'var(--green-dim)', border:'rgba(31,214,160,.3)',  label:'Go for it' },
    no:   { color:'var(--red)',   icon:<AlertTriangle size={22}/>, bg:'var(--red-dim)',   border:'rgba(240,80,104,.3)', label:'Not now' },
    wait: { color:'var(--amber)', icon:<Clock size={22}/>,        bg:'var(--amber-dim)', border:'rgba(248,146,58,.3)', label:'Wait a bit' },
  }

  return (
    <div style={{maxWidth:860}}>
      <div style={{marginBottom:24}}>
        <h1 style={{fontFamily:'Outfit',fontWeight:900,fontSize:30,marginBottom:6}}>🛒 Affordability <span className="text-gold">Agent</span></h1>
        <p style={{color:'var(--text-2)',fontSize:14}}>Before you buy anything, let AI crunch the real cost against your finances.</p>
      </div>

      <div className="card" style={{padding:24,marginBottom:20}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr auto',gap:12,marginBottom:16}}>
          <input value={item} onChange={e=>setItem(e.target.value)}
            placeholder="What do you want to buy? (e.g. iPhone 15, Laptop, Car)"
            onKeyDown={e=>e.key==='Enter'&&analyze()}
            style={{padding:'12px 16px',background:'var(--bg-2)',border:'1px solid var(--border)',borderRadius:10,color:'var(--text)',fontSize:14,fontFamily:'Plus Jakarta Sans',outline:'none'}}/>
          <div style={{display:'flex',gap:10}}>
            <input value={price} onChange={e=>setPrice(e.target.value)} type="number" placeholder="₹ Price"
              onKeyDown={e=>e.key==='Enter'&&analyze()}
              style={{width:130,padding:'12px 16px',background:'var(--bg-2)',border:'1px solid var(--border)',borderRadius:10,color:'var(--text)',fontSize:14,fontFamily:'DM Mono',outline:'none'}}/>
            <button onClick={()=>analyze()} disabled={loading}
              style={{padding:'12px 22px',background:loading?'rgba(255,255,255,.06)':'linear-gradient(135deg,#f0c040,#e8a820)',border:'none',borderRadius:10,color:'#080812',fontWeight:700,fontSize:14,cursor:loading?'not-allowed':'pointer',display:'flex',alignItems:'center',gap:8}}>
              {loading?'…':<><Search size={15}/>Analyze</>}
            </button>
          </div>
        </div>
        {error&&<div style={{color:'var(--red)',fontSize:13,marginBottom:12}}>{error}</div>}
        <div style={{fontSize:12,color:'var(--text-3)',marginBottom:10}}>Quick select:</div>
        <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          {QUICK_ITEMS.map(q=>(
            <button key={q.label} onClick={()=>{setItem(q.label);setPrice(q.price);analyze(q.label,q.price)}}
              style={{padding:'6px 14px',background:'var(--bg-2)',border:'1px solid var(--border)',borderRadius:100,fontSize:12,color:'var(--text-2)',cursor:'pointer',fontFamily:'Plus Jakarta Sans'}}>
              {q.label} — {inr(q.price)}
            </button>
          ))}
        </div>
      </div>

      {loading&&(
        <div className="card" style={{padding:40,textAlign:'center'}}>
          <div style={{fontSize:32,marginBottom:12}}>🤔</div>
          <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:16,marginBottom:8}}>Analyzing your finances…</div>
          <div style={{fontSize:13,color:'var(--text-3)'}}>Checking affordability, hidden costs, goal impact…</div>
          <div style={{display:'flex',justifyContent:'center',gap:6,marginTop:16}}>
            {[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:'50%',background:'var(--gold)',animation:`pulse 1.2s ease ${i*.2}s infinite`}}/>)}
          </div>
        </div>
      )}

      {result&&!loading&&(()=>{
        const cfg=vcfg[result.verdict]||vcfg.wait
        return (
          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            <div style={{padding:'20px 24px',background:cfg.bg,border:`1px solid ${cfg.border}`,borderRadius:14,display:'flex',alignItems:'center',gap:16}}>
              <div style={{color:cfg.color,flexShrink:0}}>{cfg.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontFamily:'Outfit',fontWeight:900,fontSize:22,color:cfg.color,marginBottom:4}}>{cfg.label}</div>
                <div style={{fontSize:14,color:'var(--text-2)'}}>{result.verdictReason}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div style={{fontSize:11,color:'var(--text-3)'}}>Real cost</div>
                <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:22,color:cfg.color}}>{inr(result.realCost)}</div>
              </div>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
              <div className="card" style={{padding:20}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>💰 Real Cost Breakdown</div>
                {result.realCostBreakdown?.map((b,i)=>(
                  <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'8px 0',borderBottom:i<result.realCostBreakdown.length-1?'1px solid var(--border)':'none'}}>
                    <span style={{fontSize:13,color:'var(--text-2)'}}>{b.label}</span>
                    <span style={{fontFamily:'DM Mono',fontSize:13}}>{inr(b.amount)}</span>
                  </div>
                ))}
              </div>
              <div className="card" style={{padding:20}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>📊 Financial Impact</div>
                {[
                  {label:'Equals',val:result.monthsOfIncome},
                  {label:'Weeks of savings',val:result.weeksOfSavings},
                  {label:'Emergency fund',val:result.emergencyFundImpact},
                  {label:'Goal impact',val:result.goalImpact},
                  {label:'Savings rate after',val:`${result.savingsRateAfter}%`},
                  result.waitMonths>0&&{label:'Comfortable in',val:`${result.waitMonths} months`},
                ].filter(Boolean).map((m,i)=>(
                  <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:i<4?'1px solid var(--border)':'none'}}>
                    <span style={{fontSize:12,color:'var(--text-3)'}}>{m.label}</span>
                    <span style={{fontSize:12,fontWeight:600,color:'var(--text)',textAlign:'right',maxWidth:160}}>{m.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {result.alternatives?.length>0&&(
              <div className="card" style={{padding:20}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14,display:'flex',alignItems:'center',gap:8}}>
                  <Lightbulb size={15} color="var(--gold)"/>Smarter Alternatives
                </div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
                  {result.alternatives.map((a,i)=>(
                    <div key={i} style={{padding:'12px 14px',background:'var(--bg-2)',borderRadius:10,border:'1px solid var(--border)'}}>
                      <div style={{fontSize:12,color:'var(--text-2)',marginBottom:6}}>{a.option}</div>
                      <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:14,color:'var(--green)'}}>Save {inr(a.saving)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{padding:'14px 18px',background:'rgba(168,127,255,.08)',border:'1px solid rgba(168,127,255,.2)',borderRadius:10,display:'flex',gap:10,alignItems:'flex-start'}}>
              <span style={{fontSize:18}}>🧠</span>
              <div style={{fontSize:13,color:'var(--text-2)',lineHeight:1.6,fontStyle:'italic'}}>{result.insight}</div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
