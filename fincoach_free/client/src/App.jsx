import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Onboarding from './pages/Onboarding.jsx'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Chat from './pages/Chat.jsx'
import Simulator from './pages/Simulator.jsx'
import Goals from './pages/Goals.jsx'
import AffordabilityAgent from './pages/AffordabilityAgent.jsx'
import IncomeInsights from './pages/IncomeInsights.jsx'
import TaxPlanner from './pages/TaxPlanner.jsx'
import HealthScore from './pages/HealthScore.jsx'
import SafetyMode from './pages/SafetyMode.jsx'

export default function App() {
  const [dna, setDna] = useState(() => {
    try { const s = sessionStorage.getItem('fc_dna'); return s ? JSON.parse(s) : null } catch { return null }
  })
  const [ready, setReady] = useState(() => !!sessionStorage.getItem('fc_ready'))

  const onDone = (profile) => {
    setDna(profile); setReady(true)
    try {
      sessionStorage.setItem('fc_ready', '1')
      if (profile) sessionStorage.setItem('fc_dna', JSON.stringify(profile))
    } catch {}
  }

  if (!ready) return <Onboarding onComplete={onDone} />

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout dna={dna} />}>
          <Route path="/"              element={<Dashboard dna={dna} />} />
          <Route path="/chat"          element={<Chat dna={dna} />} />
          <Route path="/affordability" element={<AffordabilityAgent />} />
          <Route path="/income"        element={<IncomeInsights />} />
          <Route path="/tax"           element={<TaxPlanner />} />
          <Route path="/health"        element={<HealthScore />} />
          <Route path="/safety"        element={<SafetyMode />} />
          <Route path="/simulator"     element={<Simulator />} />
          <Route path="/goals"         element={<Goals />} />
          <Route path="*"              element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
