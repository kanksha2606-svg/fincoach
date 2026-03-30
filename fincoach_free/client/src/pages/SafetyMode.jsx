import { useState } from 'react'
import { getSafetyMode } from '../services/api.js'
import { inr } from '../utils/calc.js'

export default function SafetyMode() {
  const [currentIncome, setCurrentIncome] = useState('')
  const [lastMonthIncome, setLastMonthIncome] = useState('18000')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const check = async () => {
    setLoading(true); setResult(null)
    try { const d = await getSafetyMode(parseFloat(currentIncome)||0, parseFloat(lastMonthIncome)||18000); setResult(d) }
    catch { }
    finally { setLoading(false) }
  }

  const urgBg = { immediate:'var(--red-dim)', 'this-week':'var(--amber-dim)', 'this-month':'rgba(255,255,255,.04)' }
  const urgColor = { immediate:'var(--red)', 'this-week':'var(--amber)', 'this-month':'var(--text-3)' }

  return (
    <div style={{maxWidth:860}}>
      <div style={{marginBottom:24}}>
        <h1 style={{fontFamily:'Outfit',fontWeight:900,fontSize:30,marginBottom:6}}>🔔 Income Safety <span className="text-gold">Mode</span></h1>
        <p style={{color:'var(--text-2)',fontSize:14}}>Low-income month? Activate Safety Mode for an adaptive emergency budget plan.</p>
      </div>

      <div className="card" style={{padding:24,marginBottom:20}}>
        <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:15,marginBottom:16}}>Enter this month's income so far</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr auto',gap:12}}>
          <div>
            <div style={{fontSize:12,color:'var(--text-3)',marginBottom:6}}>Income this month so far</div>
            <div style={{position:'relative'}}>
              <span style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--gold)',fontFamily:'DM Mono',fontWeight:700}}>₹</span>
              <input value={currentIncome} onChange={e=>setCurrentIncome(e.target.value)} type="number"
                placeholder="0"
                style={{width:'100%',padding:'11px 12px 11px 28px',background:'var(--bg-2)',border:'1px solid var(--border)',borderRadius:10,color:'var(--text)',fontSize:15,fontFamily:'DM Mono',outline:'none',boxSizing:'border-box'}}/>
            </div>
          </div>
          <div>
            <div style={{fontSize:12,color:'var(--text-3)',marginBottom:6}}>Last month's income</div>
            <div style={{position:'relative'}}>
              <span style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--text-3)',fontFamily:'DM Mono',fontWeight:700}}>₹</span>
              <input value={lastMonthIncome} onChange={e=>setLastMonthIncome(e.target.value)} type="number"
                style={{width:'100%',padding:'11px 12px 11px 28px',background:'var(--bg-2)',border:'1px solid var(--border)',borderRadius:10,color:'var(--text)',fontSize:15,fontFamily:'DM Mono',outline:'none',boxSizing:'border-box'}}/>
            </div>
          </div>
          <div style={{display:'flex',alignItems:'flex-end'}}>
            <button onClick={check} disabled={loading}
              style={{padding:'12px 22px',background:loading?'rgba(255,255,255,.06)':'linear-gradient(135deg,#f05068,#e03050)',border:'none',borderRadius:10,color:'white',fontWeight:700,fontSize:14,cursor:loading?'not-allowed':'pointer',whiteSpace:'nowrap'}}>
              {loading?'Checking…':'Check Safety Mode'}
            </button>
          </div>
        </div>
      </div>

      {loading&&(
        <div className="card" style={{padding:40,textAlign:'center'}}>
          <div style={{fontSize:30,marginBottom:12}}>🛡️</div>
          <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:16,marginBottom:8}}>Analyzing your situation…</div>
          <div style={{display:'flex',justifyContent:'center',gap:6,marginTop:12}}>
            {[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:'50%',background:'var(--red)',animation:`pulse 1.2s ease ${i*.2}s infinite`}}/>)}
          </div>
        </div>
      )}

      {result&&!loading&&(
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          {/* Status banner */}
          <div style={{padding:'20px 24px',background:result.shouldActivate?'var(--red-dim)':'var(--green-dim)',border:`1px solid ${result.shouldActivate?'rgba(240,80,104,.3)':'rgba(31,214,160,.3)'}`,borderRadius:14}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <div>
                <div style={{fontFamily:'Outfit',fontWeight:900,fontSize:22,color:result.shouldActivate?'var(--red)':'var(--green)',marginBottom:6}}>
                  {result.shouldActivate?'⚠️ Safety Mode Activated':'✅ You\'re OK This Month'}
                </div>
                <div style={{fontSize:14,color:'var(--text-2)'}}>{result.message}</div>
              </div>
              {result.shouldActivate&&(
                <div style={{textAlign:'right',flexShrink:0}}>
                  <div style={{fontSize:11,color:'var(--text-3)'}}>Income drop</div>
                  <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:28,color:'var(--red)'}}>{result.dropPercent}%</div>
                </div>
              )}
            </div>
          </div>

          {result.shouldActivate&&(
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
              {/* Emergency budget cuts */}
              <div className="card" style={{padding:20}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>✂️ Emergency Budget</div>
                <div style={{marginBottom:12,padding:'10px 12px',background:'var(--bg-2)',borderRadius:9}}>
                  <div style={{fontSize:11,color:'var(--text-3)'}}>Survivability</div>
                  <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:22,color:result.survivabilityDays<30?'var(--red)':'var(--amber)'}}>{result.survivabilityDays} days</div>
                </div>
                {result.cutItems?.map((c,i)=>(
                  <div key={i} style={{padding:'9px 0',borderBottom:i<result.cutItems.length-1?'1px solid var(--border)':'none'}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                      <span style={{fontSize:12,fontWeight:600}}>{c.item}</span>
                      <span style={{fontFamily:'DM Mono',fontSize:11,color:'var(--green)'}}>-{inr(c.saving)}</span>
                    </div>
                    <div style={{display:'flex',gap:8,fontSize:11}}>
                      <span style={{color:'var(--text-3)',textDecoration:'line-through'}}>{inr(c.currentSpend)}</span>
                      <span style={{color:'var(--amber)'}}>→ {inr(c.emergencyBudget)}</span>
                    </div>
                  </div>
                ))}
                <div style={{marginTop:12,padding:'10px 12px',background:'var(--green-dim)',border:'1px solid rgba(31,214,160,.2)',borderRadius:9}}>
                  <div style={{fontSize:11,color:'var(--text-3)'}}>Emergency monthly budget</div>
                  <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:20,color:'var(--green)'}}>{inr(result.emergencyBudget)}</div>
                </div>
              </div>

              {/* Goals & Critical actions */}
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {(result.pauseGoals?.length>0||result.continueGoals?.length>0)&&(
                  <div className="card" style={{padding:18}}>
                    <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:12}}>🎯 Goal Adjustments</div>
                    {result.pauseGoals?.length>0&&(
                      <div style={{marginBottom:10}}>
                        <div style={{fontSize:11,color:'var(--red)',fontWeight:700,marginBottom:6}}>PAUSE ⏸</div>
                        {result.pauseGoals.map(g=><div key={g} style={{fontSize:12,color:'var(--text-2)',padding:'4px 0'}}>{g}</div>)}
                      </div>
                    )}
                    {result.continueGoals?.length>0&&(
                      <div>
                        <div style={{fontSize:11,color:'var(--green)',fontWeight:700,marginBottom:6}}>CONTINUE ▶️</div>
                        {result.continueGoals.map(g=><div key={g} style={{fontSize:12,color:'var(--text-2)',padding:'4px 0'}}>{g}</div>)}
                      </div>
                    )}
                  </div>
                )}
                <div className="card" style={{padding:18}}>
                  <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:12}}>⚡ Critical Actions</div>
                  {result.criticalActions?.map((a,i)=>(
                    <div key={i} style={{padding:'10px 12px',background:urgBg[a.urgency],border:`1px solid ${urgColor[a.urgency]}25`,borderRadius:9,marginBottom:8}}>
                      <div style={{fontSize:12,fontWeight:700,color:urgColor[a.urgency],marginBottom:3}}>{a.action}</div>
                      <div style={{fontSize:11,color:'var(--text-3)'}}>{a.reason}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Recovery tips */}
          {result.incomeRecoveryTips?.length>0&&(
            <div className="card" style={{padding:20}}>
              <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>💡 Income Recovery Strategies</div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
                {result.incomeRecoveryTips.map((t,i)=>(
                  <div key={i} style={{padding:'12px 14px',background:'var(--bg-2)',borderRadius:10,border:'1px solid var(--border)'}}>
                    <div style={{fontSize:12,color:'var(--text-2)',marginBottom:6,lineHeight:1.4}}>{t.tip}</div>
                    <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:14,color:'var(--green)',marginBottom:2}}>{inr(t.potentialIncome)}</div>
                    <div style={{fontSize:10,color:'var(--text-3)'}}>in {t.timeframe}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
