import { Outlet, NavLink } from 'react-router-dom'
import { LayoutDashboard, MessageCircle, TrendingUp, Target, Bell, ShoppingCart, BarChart2, Receipt, Heart, ShieldAlert } from 'lucide-react'
import { USER } from '../data/mockData.js'
import { inr } from '../utils/calc.js'

const NAV = [
  { to:'/',              icon:LayoutDashboard, label:'Dashboard'      },
  { to:'/chat',          icon:MessageCircle,   label:'AI Coach'       },
  { to:'/affordability', icon:ShoppingCart,    label:'Buy Check'      },
  { to:'/income',        icon:BarChart2,        label:'Income Intel'   },
  { to:'/tax',           icon:Receipt,          label:'Tax Planner'    },
  { to:'/health',        icon:Heart,            label:'Health Score'   },
  { to:'/safety',        icon:ShieldAlert,      label:'Safety Mode'    },
  { to:'/simulator',     icon:TrendingUp,       label:'Simulator'      },
  { to:'/goals',         icon:Target,           label:'Goals'          },
]

export default function Layout({ dna }) {
  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      <aside style={{ width:215, minWidth:215, background:'var(--bg-2)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', padding:'16px 12px', gap:4, overflowY:'auto' }}>
        <div style={{ padding:'0 6px 16px', borderBottom:'1px solid var(--border)', marginBottom:6 }}>
          <div style={{ display:'flex', alignItems:'center', gap:9 }}>
            <div style={{ width:34, height:34, borderRadius:10, background:'linear-gradient(135deg,#f0c040,#e8a820)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, fontWeight:900 }}>💎</div>
            <div>
              <div style={{ fontFamily:'Outfit', fontWeight:900, fontSize:18, lineHeight:1 }} className="text-gold">FinCoach</div>
              <div style={{ fontSize:9, color:'var(--text-3)', fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase' }}>AI Financial Coach</div>
            </div>
          </div>
        </div>

        <div style={{ padding:12, background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:11, marginBottom:4 }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:dna?8:0 }}>
            <div style={{ width:34, height:34, borderRadius:'50%', background:'linear-gradient(135deg,#f0c040,#f8923a)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:12, color:'#080812' }}>
              {USER.avatar}
            </div>
            <div style={{ minWidth:0 }}>
              <div style={{ fontWeight:700, fontSize:13 }}>{USER.name}</div>
              <div style={{ fontSize:11, color:'var(--text-3)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{USER.occupation}</div>
            </div>
          </div>
          {dna && (
            <div style={{ padding:'5px 8px', background:'var(--gold-dim)', borderRadius:7, fontSize:11, color:'var(--gold)', fontWeight:700 }}>
              🧬 {dna.type}
            </div>
          )}
        </div>

        <div style={{ padding:'8px 12px', marginBottom:4 }}>
          <div style={{ fontSize:10, color:'var(--text-3)', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:3 }}>Total Balance</div>
          <div style={{ fontFamily:'DM Mono', fontWeight:500, fontSize:20, color:'var(--green)' }}>{inr(USER.balance)}</div>
          <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:4 }}>
            <span className="live-dot" />
            <span style={{ fontSize:11, color:'var(--text-3)' }}>Income received today</span>
          </div>
        </div>

        <nav style={{ flex:1, display:'flex', flexDirection:'column', gap:2 }}>
          {NAV.map(({ to, icon:Icon, label }) => (
            <NavLink key={to} to={to} end={to==='/'} style={({ isActive }) => ({
              display:'flex', alignItems:'center', gap:9,
              padding:'8px 11px', borderRadius:9,
              textDecoration:'none', fontSize:13,
              fontWeight: isActive ? 700 : 500,
              color: isActive ? 'var(--gold)' : 'var(--text-2)',
              background: isActive ? 'var(--gold-dim)' : 'transparent',
              border: isActive ? '1px solid rgba(240,192,64,.22)' : '1px solid transparent',
              transition:'all .18s',
            })}>
              <Icon size={14} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding:'11px 13px', borderRadius:10, background:'var(--red-dim)', border:'1px solid rgba(240,80,104,.22)', marginTop:4 }}>
          <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:5 }}>
            <Bell size={13} color="var(--red)" />
            <span style={{ fontSize:12, fontWeight:700, color:'var(--red)' }}>2 Active Risks</span>
          </div>
          <div style={{ fontSize:11, color:'var(--text-3)', lineHeight:1.5 }}>Emergency fund: 11 days. Night-mode spending detected.</div>
        </div>
      </aside>

      <main style={{ flex:1, overflow:'auto', padding:'24px 28px' }}>
        <Outlet />
      </main>
    </div>
  )
}
