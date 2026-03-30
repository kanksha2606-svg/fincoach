import { useState } from 'react'
import { ChevronRight, Zap, ArrowLeft } from 'lucide-react'
import { generateDNA } from '../services/api.js'

const FALLBACK_DNA = {
  type: 'Irregular Earner',
  pattern: 'Feast-or-Famine Spender',
  strength: 'Goal-oriented and ambitious',
  risk: 'Euphoria spending after income',
  insight: 'You earn well but spend without a system — one structure away from stability.',
  radarScores: { saving:42, spending:78, discipline:35, consistency:28, growth:55 },
  advice: 'Automate savings the moment income arrives — before the urge to spend kicks in.',
}

const Qs = [
  {
    id:'incomeType', q:"How do you primarily earn money?",
    opts:[
      { v:'freelance',   l:'🎨 Freelance / Project-based', d:'Client projects, gig work' },
      { v:'salary',      l:'💼 Salaried employee',          d:'Fixed monthly income' },
      { v:'business',    l:'🏪 Business owner',             d:'Variable business revenue' },
      { v:'mixed',       l:'⚡ Mixed income streams',       d:'Multiple income sources' },
    ]
  },
  {
    id:'stress', q:"What's your biggest financial pain?",
    opts:[
      { v:'month-end broke',    l:'😰 Month-end panic',      d:'Money runs out before month ends' },
      { v:'cant save',          l:'🏦 Can\'t seem to save',  d:'Spend everything somehow' },
      { v:'irregular income',   l:'📊 Unpredictable income', d:'Never know what\'s coming' },
      { v:'no direction',       l:'🎯 No financial goals',   d:'Just surviving, not growing' },
    ]
  },
  {
    id:'firstAction', q:"Money just hit your account. First thing you do?",
    opts:[
      { v:'treat myself',      l:'🎉 Treat myself',      d:'I\'ve earned it!' },
      { v:'pay bills',         l:'📋 Pay pending dues',  d:'Clear all obligations first' },
      { v:'save first',        l:'💰 Transfer to savings',d:'Pay myself first' },
      { v:'buy something',     l:'🛍️ Buy that item I wanted', d:'The thing I\'ve been eyeing' },
    ]
  },
  {
    id:'goal', q:"Most important 6-month financial goal?",
    opts:[
      { v:'emergency fund', l:'🛡️ Build emergency fund', d:'3–6 months of expenses' },
      { v:'travel',         l:'✈️ Fund a trip',           d:'That dream destination' },
      { v:'big purchase',   l:'💻 Big purchase',          d:'Phone, laptop, car…' },
      { v:'invest',         l:'📈 Start investing',       d:'SIP, stocks, mutual funds' },
    ]
  },
  {
    id:'trackingFreq', q:"How often do you track spending?",
    opts:[
      { v:'never',        l:'🙈 Never',        d:'What\'s tracking?' },
      { v:'sometimes',    l:'📱 Sometimes',    d:'When I remember' },
      { v:'weekly',       l:'📅 Weekly review',d:'I do Sunday reviews' },
      { v:'obsessively',  l:'🔍 Every rupee',  d:'I log everything' },
    ]
  },
]

export default function Onboarding({ onComplete }) {
  const [step, setStep]       = useState(-1) // -1 = landing
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(false)
  const [dna, setDna]         = useState(null)

  const handleSelect = async (qId, val) => {
    const next = { ...answers, [qId]: val }
    setAnswers(next)

    if (step < Qs.length - 1) {
      setTimeout(() => setStep(s => s + 1), 260)
    } else {
      setLoading(true)
      try {
        const profile = await generateDNA(next)
        setDna(profile)
        setStep(Qs.length) // result screen
      } catch {
        setDna(FALLBACK_DNA)
        setStep(Qs.length)
      }
      setLoading(false)
    }
  }

  /* ── Landing ── */
  if (step === -1) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24, position:'relative', overflow:'hidden' }}>
      {/* Ambient blobs */}
      {[['#f0c040','30%','20%'],['#1fd6a0','70%','75%'],['#a87fff','15%','70%']].map(([c,x,y]) => (
        <div key={c} style={{ position:'absolute', width:500, height:500, borderRadius:'50%', left:x, top:y, transform:'translate(-50%,-50%)', background:`radial-gradient(circle, ${c}09 0%, transparent 65%)`, pointerEvents:'none' }} />
      ))}

      <div className="anim-fade-up" style={{ maxWidth:520, width:'100%', textAlign:'center', position:'relative', zIndex:1 }}>
        <div style={{ fontFamily:'Outfit', fontWeight:900, fontSize:56, letterSpacing:'-2px', lineHeight:1, marginBottom:16 }}>
          <span className="text-gold">FinCoach</span>
        </div>
        <div style={{ fontSize:13, letterSpacing:'.18em', textTransform:'uppercase', color:'var(--text-3)', fontWeight:600, marginBottom:20 }}>AI Financial Coach</div>
        <p style={{ fontSize:17, color:'var(--text-2)', lineHeight:1.7, marginBottom:12 }}>
          Built for the <strong style={{ color:'var(--gold)' }}>15 crore Indians</strong> with irregular income — gig workers, freelancers, and informal earners that every other financial app ignores.
        </p>
        <p style={{ fontSize:14, color:'var(--text-3)', marginBottom:40 }}>2 minutes to build your Financial DNA. No sign-up required.</p>

        <div style={{ display:'flex', flexDirection:'column', gap:12, maxWidth:340, margin:'0 auto' }}>
          <button className="btn btn-primary btn-lg" onClick={() => setStep(0)}>
            Build My Financial DNA <ChevronRight size={18} />
          </button>
          <button className="btn btn-ghost" style={{ fontSize:13 }} onClick={() => onComplete(FALLBACK_DNA)}>
            Skip — show me the demo
          </button>
        </div>

        <div style={{ marginTop:48, display:'flex', gap:8, justifyContent:'center', flexWrap:'wrap' }}>
          {['🧬 DNA Profile','💰 Salary Architect','🔮 Future Simulator','💬 AI Coach','💀 Sub Graveyard'].map(f => (
            <span key={f} style={{ fontSize:12, color:'var(--text-3)', padding:'4px 10px', background:'rgba(255,255,255,.04)', borderRadius:100, border:'1px solid var(--border)' }}>{f}</span>
          ))}
        </div>
      </div>
    </div>
  )

  /* ── Generating ── */
  if (loading) return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20 }}>
      <div style={{ position:'relative', width:72, height:72 }}>
        <div style={{ position:'absolute', inset:0, borderRadius:'50%', border:'2px solid rgba(255,255,255,.08)', borderTop:'2px solid var(--gold)', animation:'spin 1s linear infinite' }} />
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28 }}>🧬</div>
      </div>
      <div style={{ fontFamily:'Outfit', fontWeight:700, fontSize:22 }}>Analyzing your financial DNA…</div>
      <div style={{ color:'var(--text-3)', fontSize:14 }}>Claude is building your personalized profile</div>
    </div>
  )

  /* ── Result ── */
  if (step === Qs.length && dna) {
    const keys = Object.keys(dna.radarScores || {})
    return (
      <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
        <div className="anim-scale-in" style={{ maxWidth:540, width:'100%' }}>
          <div style={{ textAlign:'center', marginBottom:24 }}>
            <div style={{ fontSize:11, letterSpacing:'.14em', textTransform:'uppercase', color:'var(--gold)', fontWeight:700, marginBottom:8 }}>🧬 Your Financial DNA</div>
            <div style={{ fontFamily:'Outfit', fontWeight:800, fontSize:30 }}>Profile Generated</div>
          </div>

          <div className="card-glow" style={{ padding:28, marginBottom:16 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
              <div>
                <div style={{ fontSize:10, color:'var(--text-3)', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:4 }}>Archetype</div>
                <div style={{ fontFamily:'Outfit', fontWeight:900, fontSize:28, lineHeight:1 }} className="text-gold">{dna.type}</div>
                <div style={{ fontSize:14, color:'var(--text-2)', marginTop:4 }}>{dna.pattern}</div>
              </div>
              <div style={{ fontSize:44 }}>🎭</div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:18 }}>
              {[
                { bg:'var(--green-dim)', border:'rgba(31,214,160,.2)', label:'💪 Strength', col:'var(--green)', val:dna.strength },
                { bg:'var(--red-dim)',   border:'rgba(240,80,104,.2)', label:'⚠️ Risk',    col:'var(--red)',   val:dna.risk    },
              ].map(x => (
                <div key={x.label} style={{ padding:'12px 14px', background:x.bg, border:`1px solid ${x.border}`, borderRadius:10 }}>
                  <div style={{ fontSize:10, color:x.col, fontWeight:700, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:5 }}>{x.label}</div>
                  <div style={{ fontSize:13, color:'var(--text)', lineHeight:1.5 }}>{x.val}</div>
                </div>
              ))}
            </div>

            {keys.map(k => (
              <div key={k} style={{ marginBottom:9 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <span style={{ fontSize:12, color:'var(--text-2)', textTransform:'capitalize' }}>{k}</span>
                  <span style={{ fontSize:12, fontFamily:'DM Mono', color:'var(--text-3)' }}>{dna.radarScores[k]}</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width:`${dna.radarScores[k]}%`, background: dna.radarScores[k]>60?'var(--green)':dna.radarScores[k]>40?'var(--gold)':'var(--red)' }} />
                </div>
              </div>
            ))}

            <div style={{ marginTop:18, padding:'14px 16px', background:'rgba(240,192,64,.07)', border:'1px solid rgba(240,192,64,.2)', borderRadius:10, fontStyle:'italic', fontSize:15, lineHeight:1.65, color:'var(--text)' }}>
              "{dna.insight}"
            </div>
          </div>

          {dna.advice && (
            <div style={{ padding:'14px 18px', background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:11, marginBottom:16, display:'flex', gap:10, alignItems:'flex-start' }}>
              <Zap size={16} color="var(--gold)" style={{ flexShrink:0, marginTop:2 }} />
              <div style={{ fontSize:13, color:'var(--text-2)', lineHeight:1.65 }}>
                <strong style={{ color:'var(--gold)' }}>AI Tip: </strong>{dna.advice}
              </div>
            </div>
          )}

          <button className="btn btn-primary btn-lg" style={{ width:'100%' }} onClick={() => onComplete(dna)}>
            Enter Dashboard <ChevronRight size={18} />
          </button>
        </div>
      </div>
    )
  }

  /* ── Question ── */
  const q = Qs[step]
  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ maxWidth:540, width:'100%' }}>

        {/* Progress bar */}
        <div style={{ marginBottom:32 }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:7 }}>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>Building your Financial DNA</span>
            <span style={{ fontSize:12, fontFamily:'DM Mono', color:'var(--gold)' }}>{step+1} / {Qs.length}</span>
          </div>
          <div className="progress" style={{ height:3 }}>
            <div className="progress-bar" style={{ width:`${(step/Qs.length)*100}%`, background:'linear-gradient(90deg,var(--gold),var(--amber))' }} />
          </div>
        </div>

        {step > 0 && (
          <button onClick={() => setStep(s=>s-1)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-3)', display:'flex', alignItems:'center', gap:6, fontSize:13, marginBottom:16, padding:0 }}>
            <ArrowLeft size={14} /> Back
          </button>
        )}

        <h2 key={`q-${step}`} style={{ fontFamily:'Outfit', fontWeight:800, fontSize:26, lineHeight:1.3, marginBottom:24, animation:'fadeUp .35s ease' }}>
          {q.q}
        </h2>

        <div key={`opts-${step}`} style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {q.opts.map((opt, i) => (
            <button key={opt.v} onClick={() => handleSelect(q.id, opt.v)} style={{
              background: answers[q.id]===opt.v ? 'var(--gold-dim)' : 'var(--bg-card)',
              border:`1px solid ${answers[q.id]===opt.v ? 'rgba(240,192,64,.35)' : 'var(--border)'}`,
              borderRadius:12, padding:'15px 18px', textAlign:'left', cursor:'pointer',
              display:'flex', justifyContent:'space-between', alignItems:'center',
              transition:'all .18s', animation:`fadeUp .4s ease ${i*.06}s both`,
            }}
            onMouseEnter={e=>{ if(answers[q.id]!==opt.v){ e.currentTarget.style.borderColor='rgba(240,192,64,.28)'; e.currentTarget.style.background='rgba(255,255,255,.04)' }}}
            onMouseLeave={e=>{ if(answers[q.id]!==opt.v){ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='var(--bg-card)' }}}
            >
              <div>
                <div style={{ fontWeight:600, fontSize:14, marginBottom:2, color:'var(--text)' }}>{opt.l}</div>
                <div style={{ fontSize:12, color:'var(--text-3)' }}>{opt.d}</div>
              </div>
              <ChevronRight size={16} color="var(--text-3)" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
