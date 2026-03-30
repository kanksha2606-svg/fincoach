import { useState, useRef, useEffect } from 'react'
import { Send, Bot } from 'lucide-react'
import { sendChatMessage } from '../services/api.js'
import { USER } from '../data/mockData.js'

const QUICK = [
  "Am I on track for my Goa trip?",
  "Should I buy a MacBook this month?",
  "Where is my money leaking?",
  "How do I fix my emergency fund fast?",
  "Analyze my late-night spending",
  "What's my single biggest risk?",
  "Give me a 90-day savings plan",
  "Can I afford to invest ₹5,000/month?",
]

const INITIAL = {
  role:'assistant',
  content:`Hey Priya! 👋 I'm your AI Financial Coach — and I have your full financial picture open in front of me right now.\n\nYou just received ₹55,000 today. Your emergency fund is at only 11 days (the target is 90), and I've spotted a late-night spending pattern that's quietly costing you ₹58k a year.\n\nAsk me anything — I'll give you advice based on your actual numbers, not generic tips.`,
  ts: new Date(),
}

export default function Chat({ dna }) {
  const [msgs, setMsgs]       = useState([INITIAL])
  const [input, setInput]     = useState('')
  const [loading, setLoading] = useState(false)
  const endRef                = useRef(null)
  const textareaRef           = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs, loading])

  const send = async (text) => {
    const t = (text || input).trim()
    if (!t || loading) return
    setInput('')
    if (textareaRef.current) { textareaRef.current.style.height = 'auto' }

    const userMsg = { role:'user', content:t, ts:new Date() }
    const newMsgs = [...msgs, userMsg]
    setMsgs(newMsgs)
    setLoading(true)

    try {
      const apiMsgs = newMsgs.map(m => ({ role:m.role, content:m.content }))
      const reply   = await sendChatMessage(apiMsgs, { name:USER.name, occupation:USER.occupation, dnaType: dna?.type, dnaPattern: dna?.pattern })
      setMsgs(prev => [...prev, { role:'assistant', content:reply, ts:new Date() }])
    } catch {
      setMsgs(prev => [...prev, { role:'assistant', content:"The AI coach is momentarily unavailable. Please try again in a second.", ts:new Date(), err:true }])
    }
    setLoading(false)
  }

  const handleKey = (e) => { if (e.key==='Enter' && !e.shiftKey) { e.preventDefault(); send() } }

  return (
    <div style={{ maxWidth:800, height:'calc(100vh - 64px)', display:'flex', flexDirection:'column' }}>
      {/* Header */}
      <div style={{ marginBottom:18 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:6 }}>
          <div style={{ width:42, height:42, borderRadius:12, background:'linear-gradient(135deg,#f0c040,#f8923a)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Bot size={21} color="#080812" />
          </div>
          <div>
            <h1 style={{ fontFamily:'Outfit', fontWeight:800, fontSize:24 }}>AI Financial Coach</h1>
            <div style={{ fontSize:12, color:'var(--text-3)', display:'flex', alignItems:'center', gap:6 }}>
              <span className="live-dot" />
              Powered by Claude · Knows your full financial context
            </div>
          </div>
        </div>
        {/* Quick prompt chips */}
        <div style={{ display:'flex', gap:7, flexWrap:'wrap', paddingTop:4 }}>
          {QUICK.slice(0,4).map(p => (
            <button key={p} onClick={() => send(p)} style={{
              background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:100,
              padding:'5px 13px', fontSize:12, color:'var(--text-2)', cursor:'pointer',
              transition:'all .18s', fontFamily:'Plus Jakarta Sans',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(240,192,64,.35)'; e.currentTarget.style.color='var(--gold)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-2)' }}
            >{p}</button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="chat-scroll" style={{ flex:1, overflowY:'auto', display:'flex', flexDirection:'column', gap:14, paddingRight:4, marginBottom:14 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display:'flex', gap:10, flexDirection: m.role==='user' ? 'row-reverse' : 'row', animation:'fadeUp .3s ease' }}>
            <div style={{
              width:32, height:32, borderRadius:9, flexShrink:0,
              background: m.role==='user' ? 'linear-gradient(135deg,#f0c040,#f8923a)' : 'linear-gradient(135deg,#161630,#25254a)',
              border: m.role==='assistant' ? '1px solid rgba(240,192,64,.2)' : 'none',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize: m.role==='user' ? 11 : 15, fontWeight:800,
              color: m.role==='user' ? '#080812' : 'var(--gold)', marginTop:2,
            }}>
              {m.role==='user' ? 'PS' : '💎'}
            </div>
            <div style={{
              maxWidth:'74%', padding:'12px 16px',
              background: m.role==='user'
                ? 'linear-gradient(135deg,rgba(240,192,64,.1),rgba(248,146,58,.07))'
                : m.err ? 'var(--red-dim)' : 'var(--bg-card)',
              border:`1px solid ${m.role==='user' ? 'rgba(240,192,64,.22)' : m.err ? 'rgba(240,80,104,.25)' : 'var(--border)'}`,
              borderRadius: m.role==='user' ? '14px 3px 14px 14px' : '3px 14px 14px 14px',
              fontSize:14, lineHeight:1.72, color:'var(--text)', whiteSpace:'pre-wrap',
            }}>
              {m.content}
              <div style={{ fontSize:10, color:'var(--text-3)', marginTop:5, textAlign: m.role==='user' ? 'right' : 'left' }}>
                {m.ts.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display:'flex', gap:10 }}>
            <div style={{ width:32, height:32, borderRadius:9, background:'linear-gradient(135deg,#161630,#25254a)', border:'1px solid rgba(240,192,64,.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15 }}>💎</div>
            <div style={{ padding:'14px 18px', background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:'3px 14px 14px 14px', display:'flex', gap:5, alignItems:'center' }}>
              {[0,1,2].map(i => <div key={i} style={{ width:7, height:7, borderRadius:'50%', background:'var(--gold)', animation:`pulse 1.2s ease ${i*.2}s infinite` }} />)}
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* More prompts */}
      <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:10 }}>
        {QUICK.slice(4).map(p => (
          <button key={p} onClick={() => send(p)} style={{
            background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.06)',
            borderRadius:100, padding:'4px 11px', fontSize:11, color:'var(--text-3)',
            cursor:'pointer', transition:'all .18s', fontFamily:'Plus Jakarta Sans',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(240,192,64,.25)'; e.currentTarget.style.color='var(--gold)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,.06)'; e.currentTarget.style.color='var(--text-3)' }}
          >{p}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ display:'flex', gap:9, alignItems:'flex-end', background:'var(--bg-card)', border:'1px solid var(--border-2)', borderRadius:12, padding:'9px 13px' }}>
        <textarea
          ref={textareaRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask anything about your finances…"
          rows={1}
          style={{ flex:1, background:'none', border:'none', outline:'none', color:'var(--text)', fontSize:14, fontFamily:'Plus Jakarta Sans', resize:'none', lineHeight:1.6, maxHeight:110, overflowY:'auto' }}
          onInput={e => { e.target.style.height='auto'; e.target.style.height=Math.min(e.target.scrollHeight,110)+'px' }}
        />
        <button onClick={() => send()} disabled={!input.trim()||loading} style={{
          width:36, height:36, borderRadius:9, flexShrink:0,
          background: input.trim()&&!loading ? 'linear-gradient(135deg,#f0c040,#e8a820)' : 'rgba(255,255,255,.06)',
          border:'none', cursor: input.trim()&&!loading ? 'pointer' : 'not-allowed',
          display:'flex', alignItems:'center', justifyContent:'center', transition:'all .18s',
        }}>
          <Send size={15} color={input.trim()&&!loading ? '#080812' : 'var(--text-3)'} />
        </button>
      </div>
    </div>
  )
}
