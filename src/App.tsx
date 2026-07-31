import { useState } from 'react'
import { AppSidebar } from './components/AppSidebar'
import { Topbar } from './components/Topbar'
import { AlertPanel } from './features/alerts/AlertPanel'
import { MonitoringSection } from './features/monitoring/MonitoringSection'
import { HealthOverview } from './features/overview/HealthOverview'
import { WelcomePanel } from './features/overview/WelcomePanel'
import { ScheduleWorkspace } from './features/schedule/ScheduleWorkspace'
import type { AlertDecision } from './types/dashboard'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [alertDecision, setAlertDecision] = useState<AlertDecision>('pending')

  return (
    <div className="app-shell">
      <AppSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Topbar onOpenMenu={() => setMenuOpen(true)} />
        <div className="dashboard" id="overview">
          <WelcomePanel />
          <AlertPanel decision={alertDecision} onDecision={setAlertDecision} />
          <HealthOverview />
          <ScheduleWorkspace decision={alertDecision} />
          <MonitoringSection />
        </div>
      </main>
    </div>
  )
}

export default App
