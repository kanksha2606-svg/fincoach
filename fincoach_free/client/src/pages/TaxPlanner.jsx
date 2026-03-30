import { useState } from 'react'
import { getTaxEstimate } from '../services/api.js'
import { inr } from '../utils/calc.js'

export default function TaxPlanner() {
  const [income, setIncome] = useState('660000')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const estimate = async () => {
    const v = parseFloat(income)
    if (!v || v <= 0) return
    setLoading(true); setResult(null)
    try { const d = await getTaxEstimate(v); setResult(d) }
    catch { }
    finally { setLoading(false) }
  }

  const urgColor = { high:'var(--red)', medium:'var(--amber)', low:'var(--green)' }

  return (
    <div style={{maxWidth:900}}>
      <div style={{marginBottom:24}}>
        <h1 style={{fontFamily:'Outfit',fontWeight:900,fontSize:30,marginBottom:6}}>🧾 Tax <span className="text-gold">Planner</span></h1>
        <p style={{color:'var(--text-2)',fontSize:14}}>Estimate your tax as a freelancer and find every legal deduction available to you.</p>
      </div>

      <div className="card" style={{padding:22,marginBottom:20}}>
        <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:15,marginBottom:14}}>Enter Your Annual Income</div>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div style={{position:'relative',flex:1}}>
            <span style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',color:'var(--gold)',fontFamily:'DM Mono',fontWeight:700,fontSize:16}}>₹</span>
            <input value={income} onChange={e=>setIncome(e.target.value)} type="number"
              onKeyDown={e=>e.key==='Enter'&&estimate()}
              style={{width:'100%',padding:'12px 16px 12px 34px',background:'var(--bg-2)',border:'1px solid var(--border)',borderRadius:10,color:'var(--text)',fontSize:18,fontFamily:'DM Mono',outline:'none',boxSizing:'border-box'}}/>
          </div>
          <button onClick={estimate} disabled={loading}
            style={{padding:'12px 28px',background:loading?'rgba(255,255,255,.06)':'linear-gradient(135deg,#f0c040,#e8a820)',border:'none',borderRadius:10,color:'#080812',fontWeight:700,fontSize:14,cursor:loading?'not-allowed':'pointer',flexShrink:0}}>
            {loading?'Calculating…':'Calculate Tax'}
          </button>
        </div>
        <div style={{display:'flex',gap:8,marginTop:12,flexWrap:'wrap'}}>
          {[480000,660000,900000,1200000,1800000].map(v=>(
            <button key={v} onClick={()=>{setIncome(v);}}
              style={{padding:'5px 13px',background:parseFloat(income)===v?'var(--gold-dim)':'var(--bg-2)',border:parseFloat(income)===v?'1px solid rgba(240,192,64,.4)':'1px solid var(--border)',borderRadius:100,fontSize:12,color:parseFloat(income)===v?'var(--gold)':'var(--text-3)',cursor:'pointer'}}>
              {inr(v)}
            </button>
          ))}
        </div>
      </div>

      {loading&&(
        <div className="card" style={{padding:40,textAlign:'center'}}>
          <div style={{fontSize:28,marginBottom:12}}>🧮</div>
          <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:16,marginBottom:8}}>Calculating your taxes…</div>
          <div style={{display:'flex',justifyContent:'center',gap:6,marginTop:12}}>
            {[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:'50%',background:'var(--gold)',animation:`pulse 1.2s ease ${i*.2}s infinite`}}/>)}
          </div>
        </div>
      )}

      {result&&!loading&&(
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          {/* Summary */}
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12}}>
            {[
              {label:'Gross Income',val:inr(result.grossIncome),color:'var(--text)'},
              {label:'Estimated Tax',val:inr(result.estimatedTax),color:'var(--red)'},
              {label:'Tax Savings Possible',val:inr(result.taxSavingPotential),color:'var(--green)'},
              {label:'Net Take-Home',val:inr(result.netTakeHome),color:'var(--gold)'},
            ].map(s=>(
              <div key={s.label} className="card" style={{padding:'14px 16px'}}>
                <div style={{fontSize:11,color:'var(--text-3)',marginBottom:4}}>{s.label}</div>
                <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:18,color:s.color}}>{s.val}</div>
                {s.label==='Estimated Tax'&&<div style={{fontSize:11,color:'var(--text-3)',marginTop:2}}>Rate: {result.effectiveRate?.toFixed(1)}%</div>}
              </div>
            ))}
          </div>

          {/* Deductions */}
          <div className="card" style={{padding:22}}>
            <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:15,marginBottom:16}}>💡 Available Deductions</div>
            <div style={{display:'flex',flexDirection:'column',gap:10}}>
              {result.deductions?.map((d,i)=>(
                <div key={i} style={{padding:'13px 15px',background:'var(--green-dim)',border:'1px solid rgba(31,214,160,.2)',borderRadius:10}}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                    <div>
                      <span style={{fontFamily:'DM Mono',fontSize:12,color:'var(--green)',fontWeight:700,marginRight:10}}>{d.section}</span>
                      <span style={{fontSize:13,fontWeight:600}}>{d.description}</span>
                    </div>
                    <div style={{textAlign:'right',flexShrink:0}}>
                      <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:14,color:'var(--green)'}}>Save {inr(Math.round((d.recommended||d.maxLimit)*0.3))}</div>
                      <div style={{fontSize:10,color:'var(--text-3)'}}>Max: {inr(d.maxLimit)}</div>
                    </div>
                  </div>
                  <div style={{fontSize:11,color:'var(--text-3)'}}>Recommended: {inr(d.recommended)} via {d.instrument}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
            {/* Action items */}
            <div className="card" style={{padding:20}}>
              <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>✅ Action Items</div>
              {result.actionItems?.map((a,i)=>(
                <div key={i} style={{padding:'10px 12px',background:'var(--amber-dim)',border:'1px solid rgba(248,146,58,.2)',borderRadius:9,marginBottom:8}}>
                  <div style={{fontSize:12,fontWeight:600,marginBottom:3}}>{a.action}</div>
                  <div style={{display:'flex',justifyContent:'space-between'}}>
                    <span style={{fontSize:11,color:'var(--text-3)'}}>Deadline: {a.deadline}</span>
                    <span style={{fontFamily:'DM Mono',fontSize:11,color:'var(--green)'}}>Save {inr(a.saving)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quarterly advance tax */}
            <div className="card" style={{padding:20}}>
              <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>📆 Advance Tax Schedule</div>
              <div style={{padding:'14px 16px',background:'var(--bg-2)',borderRadius:10,marginBottom:12}}>
                <div style={{fontSize:12,color:'var(--text-3)',marginBottom:4}}>Quarterly Payment</div>
                <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:24,color:'var(--amber)'}}>{inr(result.quarterlyAdvanceTax)}</div>
                <div style={{fontSize:11,color:'var(--text-3)',marginTop:4}}>Due: Jun 15, Sep 15, Dec 15, Mar 15</div>
              </div>
              {result.gstApplicable&&(
                <div style={{padding:'12px 14px',background:'var(--red-dim)',border:'1px solid rgba(240,80,104,.2)',borderRadius:9}}>
                  <div style={{fontSize:12,fontWeight:700,color:'var(--red)',marginBottom:3}}>⚠️ GST Registration Required</div>
                  <div style={{fontSize:11,color:'var(--text-3)'}}>Your income exceeds ₹{inr(result.gstThreshold)} threshold. Register for GST.</div>
                </div>
              )}
              <div style={{marginTop:12,padding:'10px 12px',background:'rgba(168,127,255,.08)',border:'1px solid rgba(168,127,255,.2)',borderRadius:9,fontSize:12,color:'var(--text-2)',lineHeight:1.6,fontStyle:'italic'}}>
                🧠 {result.insight}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
