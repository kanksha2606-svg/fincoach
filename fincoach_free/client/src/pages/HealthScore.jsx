import { useState, useEffect } from 'react'
import { getHealthScore } from '../services/api.js'
import { inr } from '../utils/calc.js'

export default function HealthScore() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getHealthScore().then(d => setData(d)).catch(()=>{}).finally(()=>setLoading(false))
  }, [])

  const colorMap = { red:'var(--red)', amber:'var(--amber)', green:'var(--green)' }

  const ScoreRing = ({ score, color, size=120 }) => {
    const r = (size/2) - 10
    const circ = 2 * Math.PI * r
    const filled = (score/100) * circ
    return (
      <svg width={size} height={size} style={{transform:'rotate(-90deg)'}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth={8}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
          strokeDasharray={`${filled} ${circ}`} strokeLinecap="round" style={{transition:'stroke-dasharray 1s ease'}}/>
      </svg>
    )
  }

  return (
    <div style={{maxWidth:900}}>
      <div style={{marginBottom:24}}>
        <h1 style={{fontFamily:'Outfit',fontWeight:900,fontSize:30,marginBottom:6}}>🏆 Financial Health <span className="text-gold">Score</span></h1>
        <p style={{color:'var(--text-2)',fontSize:14}}>Your comprehensive financial health report — built for gig workers and freelancers.</p>
      </div>

      {loading?(
        <div className="card" style={{padding:60,textAlign:'center'}}>
          <div style={{fontSize:40,marginBottom:16}}>🏆</div>
          <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:18,marginBottom:8}}>Calculating your financial health…</div>
          <div style={{fontSize:13,color:'var(--text-3)',marginBottom:20}}>Analyzing income, savings, goals, spending patterns…</div>
          <div style={{display:'flex',justifyContent:'center',gap:6}}>
            {[0,1,2].map(i=><div key={i} style={{width:10,height:10,borderRadius:'50%',background:'var(--gold)',animation:`pulse 1.2s ease ${i*.2}s infinite`}}/>)}
          </div>
        </div>
      ):data&&(
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          {/* Overall score */}
          <div className="card-gold" style={{padding:28,display:'flex',alignItems:'center',gap:28}}>
            <div style={{position:'relative',flexShrink:0}}>
              <ScoreRing score={data.overallScore} color={colorMap[data.statusColor]||'var(--amber)'} size={130}/>
              <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
                <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:32,color:colorMap[data.statusColor]||'var(--amber)',lineHeight:1}}>{data.overallScore}</div>
                <div style={{fontSize:10,color:'var(--text-3)'}}>/ 100</div>
              </div>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:11,color:'var(--text-3)',fontWeight:700,textTransform:'uppercase',letterSpacing:'.08em',marginBottom:4}}>Financial Health Status</div>
              <div style={{fontFamily:'Outfit',fontWeight:900,fontSize:28,color:colorMap[data.statusColor]||'var(--amber)',marginBottom:8}}>{data.status}</div>
              <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
                <div style={{padding:'8px 14px',background:'var(--green-dim)',border:'1px solid rgba(31,214,160,.25)',borderRadius:9}}>
                  <div style={{fontSize:10,color:'var(--text-3)',marginBottom:2}}>Top win</div>
                  <div style={{fontSize:12,fontWeight:600,color:'var(--green)'}}>{data.topWin}</div>
                </div>
                <div style={{padding:'8px 14px',background:'var(--red-dim)',border:'1px solid rgba(240,80,104,.25)',borderRadius:9}}>
                  <div style={{fontSize:10,color:'var(--text-3)',marginBottom:2}}>Top priority</div>
                  <div style={{fontSize:12,fontWeight:600,color:'var(--red)'}}>{data.topFix}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Category breakdown */}
          <div className="card" style={{padding:22}}>
            <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:15,marginBottom:18}}>Score Breakdown</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:14}}>
              {data.categories?.map(c=>{
                const col = c.score>=70?'var(--green)':c.score>=40?'var(--amber)':'var(--red)'
                return (
                  <div key={c.name} style={{display:'flex',gap:12,alignItems:'center'}}>
                    <div style={{position:'relative',flexShrink:0}}>
                      <ScoreRing score={c.score} color={col} size={56}/>
                      <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
                        <span style={{fontFamily:'DM Mono',fontWeight:700,fontSize:12,color:col}}>{c.score}</span>
                      </div>
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:13,marginBottom:2}}>{c.name}</div>
                      <div style={{fontSize:11,color:'var(--text-3)',lineHeight:1.4}}>{c.tip}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
            {/* Next milestone */}
            {data.nextMilestone&&(
              <div className="card" style={{padding:20}}>
                <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>🎯 Next Milestone</div>
                <div style={{padding:'16px',background:'var(--gold-dim)',border:'1px solid rgba(240,192,64,.25)',borderRadius:10}}>
                  <div style={{fontFamily:'DM Mono',fontWeight:700,fontSize:22,color:'var(--gold)',marginBottom:4}}>{inr(data.nextMilestone.target)}</div>
                  <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{data.nextMilestone.action}</div>
                  <div style={{fontSize:11,color:'var(--text-3)'}}>Timeline: {data.nextMilestone.timeframe}</div>
                </div>
              </div>
            )}
            {/* Weekly challenge */}
            <div className="card" style={{padding:20}}>
              <div style={{fontFamily:'Outfit',fontWeight:700,fontSize:14,marginBottom:14}}>⚡ This Week's Challenge</div>
              <div style={{padding:'16px',background:'rgba(168,127,255,.08)',border:'1px solid rgba(168,127,255,.25)',borderRadius:10}}>
                <div style={{fontSize:22,marginBottom:8}}>💪</div>
                <div style={{fontSize:14,fontWeight:600,lineHeight:1.6,color:'var(--text)'}}>{data.weeklyChallenge}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
