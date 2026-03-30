import { useState, useEffect } from 'react'
import { getVolatilityReport, getIncomeTarget } from '../services/api.js'
import { inr } from '../utils/calc.js'

const MONTHS = ['February 2025','March 2025','April 2025','May 2025','June 2025']

export default function IncomeInsights() {
  const [vol, setVol] = useState(null)
  const [target, setTarget] = useState(null)
  const [loadingVol, setLoadingVol] = useState(false)
  const [loadingTarget, setLoadingTarget] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[1])

  const fetchVolatility = async () => {
    setLoadingVol(true)
    try { const d = await getVolatilityReport(); setVol(d) }
    catch { }
    finally { setLoadingVol(false) }
  }

  const fetchTarget = async (m) => {
    setLoadingTarget(true)
    try { const d = await getIncomeTarget(m); setTarget(d) }
    catch { }
    finally { setLoadingTarget(false) }
  }

  useEffect(() => { fetchVolatility(); fetchTarget(selectedMonth) }, [])

  const colorMap = { red:'var(--red)', amber:'var(--amber)', green:'var(--green)' }
  const effortColor = { low:'var(--green)', medium:'var(--amber)', high:'var(--red)' }
  const urgColor = { high:'var(--red)', medium:'var(--amber)', low:'var(--green)' }

  return (
    <div style={{maxWidth:1080}}>
      <div style={{marginBottom:24}}>
        <h1 style={{fontFamily:'Outfit',fontWeight:900,fontSize:30,marginBottom:6}}>📊 Income <span className="text-gold">Insights</span></h1>
        <p style={{color:'var(--text-2)',fontSize:14}}>Understand your income patterns and plan realistic targets — built for gig workers.</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
        {/* Volatility Section */}
        <div>
          <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:17,marginBottom:14,display:'flex',alignItems:'center',gap:10}}>
            📉 Income Stability Score
            <button onClick={fetchVolatility} disabled={loadingVol}
              style={{padding:'4px 12px',background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:20,fontSize:11,color:'var(--text-3)',cursor:'pointer'}}>
              {loadingVol?'…':'Refresh'}
            </button>
          </div>

          {loadingVol?(
            <div className="card" style={{padding:40,textAlign:'center'}}>
              <div style={{display:'flex',justifyContent:'center',gap:6,marginBottom:12}}>
                {[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:'50%',background:'var(--gold)',animation:`pulse 1.2s ease ${i*.2}s infinite`}}/>)}
              </div>
              <div style={{fontSize:13,color:'var(--text-3)'}}>Analyzing income patterns…</div>
            </div>
          ):vol?(
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              <div className="card" style={{padding:22,borderTop:`3px solid ${colorMap[vol.stabilityColor]||'var(--amber)'}`}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
                  <div>
                    <div style={{fontSize:11,color:'var(--text-3)',fontWeight:700,textTransform:'uppercase',letterSpacing:'.06em',marginBottom:4}}>Stability Score</div>
                    <div style={{fontFamily:'DM Mono',fontWeight:600,fontSize:44,color:colorMap[vol.stabilityColor]||'var(--amber)',lineHeight:1}}>{vol.stabilityScore}<span style={{fontSize:22}}>/100</span></div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <span style={{padding:'6px 14px',borderRadius:100,fontSize:12,fontWeight:700,background:colorMap[vol.stabilityColor]+'20',color:colorMap[vol.stabilityColor]||'var(--amber)'}}>{vol.stabilityLabel}</span>
                    <div style={{fontSize:11,color:'var(--text-3)',marginTop:8}}>Volatility: {vol.volatilityPercent}%</div>
                  </div>
                </div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                  {[
                    {label:'Avg Monthly',val:inr(vol.avgMonthlyIncome),color:'var(--text)'},
                    {label:'Safe Budget',val:inr(vol.safeMonthlyBudget),color:'var(--green)'},
                    {label:'Predicted Next',val:inr(vol.predictedNextMonth),color:'var(--amber)'},
                    {label:'Emergency Target',val:inr(vol.emergencyFundTarget),color:'var(--red)'},
                  ].map(s=>(
                    <div key={s.label} style={{padding:'10px 12px',background:'var(--bg-2)',borderRadius:9}}>
                      <div style={{fontSize:10,color:'var(--text-3)',marginBottom:3}}>{s.label}</div>
                      <div style={{fontFamily:'DM Mono',fontWeight:600,fontSize:16,color:s.color}}>{s.val}</div>
                    </div>
                  ))}
                </div>
                <div style={{marginTop:12,padding:'10px 12px',background:'rgba(168,127,255,.08)',border:'1px solid rgba(168,127,255,.2)',borderRadius:9,fontSize:12,color:'var(--text-2)',lineHeight:1.6,fontStyle:'italic'}}>
                  🧠 {vol.insight}
                </div>
              </div>

              <div className="card" style={{padding:20}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>⚡ Recommendations</div>
                {vol.recommendations?.map((r,i)=>(
                  <div key={i} style={{padding:'11px 13px',borderRadius:9,background:urgColor[r.urgency]+'12',border:`1px solid ${urgColor[r.urgency]}30`,marginBottom:8}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
                      <span style={{fontSize:12,fontWeight:700,color:urgColor[r.urgency]}}>{r.action}</span>
                      <span style={{fontSize:10,padding:'2px 8px',borderRadius:20,background:urgColor[r.urgency]+'20',color:urgColor[r.urgency]}}>{r.urgency}</span>
                    </div>
                    <div style={{fontSize:11,color:'var(--text-3)'}}>{r.impact}</div>
                  </div>
                ))}
              </div>
            </div>
          ):(
            <div className="card" style={{padding:30,textAlign:'center'}}>
              <button onClick={fetchVolatility} style={{padding:'10px 24px',background:'linear-gradient(135deg,#f0c040,#e8a820)',border:'none',borderRadius:10,color:'#080812',fontWeight:700,cursor:'pointer'}}>
                Analyze My Income Stability
              </button>
            </div>
          )}
        </div>

        {/* Income Target Section */}
        <div>
          <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:17,marginBottom:14,display:'flex',alignItems:'center',gap:10}}>
            🎯 Income Target Generator
          </div>

          <div className="card" style={{padding:16,marginBottom:12}}>
            <div style={{fontSize:12,color:'var(--text-3)',marginBottom:8}}>Plan targets for:</div>
            <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
              {MONTHS.map(m=>(
                <button key={m} onClick={()=>{setSelectedMonth(m);fetchTarget(m)}}
                  style={{padding:'6px 14px',borderRadius:100,fontSize:12,fontWeight:selectedMonth===m?700:400,background:selectedMonth===m?'var(--gold-dim)':'var(--bg-2)',border:selectedMonth===m?'1px solid rgba(240,192,64,.4)':'1px solid var(--border)',color:selectedMonth===m?'var(--gold)':'var(--text-2)',cursor:'pointer'}}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          {loadingTarget?(
            <div className="card" style={{padding:40,textAlign:'center'}}>
              <div style={{display:'flex',justifyContent:'center',gap:6,marginBottom:12}}>
                {[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:'50%',background:'var(--gold)',animation:`pulse 1.2s ease ${i*.2}s infinite`}}/>)}
              </div>
              <div style={{fontSize:13,color:'var(--text-3)'}}>Calculating income targets…</div>
            </div>
          ):target?(
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
                {[
                  {label:'🔴 Minimum',sub:'Survival mode',val:target.minimumTarget,color:'var(--red)'},
                  {label:'🟡 Comfortable',sub:'Goals on track',val:target.comfortableTarget,color:'var(--amber)'},
                  {label:'🟢 Growth',sub:'Accelerated',val:target.growthTarget,color:'var(--green)'},
                ].map(t=>(
                  <div key={t.label} className="card" style={{padding:'14px 12px',borderTop:`3px solid ${t.color}`}}>
                    <div style={{fontSize:11,color:'var(--text-3)',marginBottom:2}}>{t.label}</div>
                    <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:18,color:t.color,marginBottom:2}}>{inr(t.val)}</div>
                    <div style={{fontSize:10,color:'var(--text-3)'}}>{t.sub}</div>
                  </div>
                ))}
              </div>

              <div className="card" style={{padding:18}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:12}}>Daily & Weekly Targets</div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10}}>
                  {[
                    {label:'Per Day',val:inr(target.dailyTarget)},
                    {label:'Per Week',val:inr(target.weeklyTarget)},
                    {label:'Risk Buffer',val:inr(target.riskBuffer)},
                  ].map(t=>(
                    <div key={t.label} style={{padding:'10px 12px',background:'var(--bg-2)',borderRadius:9,textAlign:'center'}}>
                      <div style={{fontSize:10,color:'var(--text-3)',marginBottom:4}}>{t.label}</div>
                      <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:16,color:'var(--gold)'}}>{t.val}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{padding:18}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:12}}>📦 Projects Needed</div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
                  {[
                    {label:'Small (₹8k-15k)',val:target.projectsNeeded?.small,color:'var(--text-3)'},
                    {label:'Medium (₹20-40k)',val:target.projectsNeeded?.medium,color:'var(--amber)'},
                    {label:'Large (₹50k+)',val:target.projectsNeeded?.large,color:'var(--green)'},
                  ].map(p=>(
                    <div key={p.label} style={{padding:'10px 12px',background:'var(--bg-2)',borderRadius:9,textAlign:'center'}}>
                      <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:24,color:p.color}}>{p.val}</div>
                      <div style={{fontSize:10,color:'var(--text-3)',marginTop:2}}>{p.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {target.strategies?.length>0&&(
                <div className="card" style={{padding:18}}>
                  <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:12}}>💡 Income Growth Strategies</div>
                  {target.strategies.map((s,i)=>(
                    <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'9px 0',borderBottom:i<target.strategies.length-1?'1px solid var(--border)':'none'}}>
                      <span style={{fontSize:12,color:'var(--text-2)',flex:1}}>{s.strategy}</span>
                      <div style={{display:'flex',gap:10,alignItems:'center',flexShrink:0}}>
                        <span style={{fontSize:11,fontFamily:'DM Mono',color:'var(--green)'}}>+{inr(s.potentialIncrease)}</span>
                        <span style={{fontSize:10,padding:'2px 8px',borderRadius:20,background:effortColor[s.effort]+'15',color:effortColor[s.effort]}}>{s.effort}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div style={{padding:'12px 16px',background:'rgba(168,127,255,.08)',border:'1px solid rgba(168,127,255,.2)',borderRadius:10,fontSize:13,color:'var(--text-2)',lineHeight:1.6,fontStyle:'italic'}}>
                🧠 {target.insight}
              </div>
            </div>
          ):(
            <div className="card" style={{padding:30,textAlign:'center'}}>
              <button onClick={()=>fetchTarget(selectedMonth)} style={{padding:'10px 24px',background:'linear-gradient(135deg,#f0c040,#e8a820)',border:'none',borderRadius:10,color:'#080812',fontWeight:700,cursor:'pointer'}}>
                Generate Income Targets
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
