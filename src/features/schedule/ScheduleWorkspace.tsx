import type { AlertDecision } from '../../types/dashboard'
import { SchedulePanel } from './SchedulePanel'
import { ScheduleSidebar } from './ScheduleSidebar'
import { useScheduleControls } from './useScheduleControls'

type ScheduleWorkspaceProps = {
  decision: AlertDecision
}

export function ScheduleWorkspace({ decision }: ScheduleWorkspaceProps) {
  const schedule = useScheduleControls()

  return (
    <div className="main-grid">
      <SchedulePanel
        decision={decision}
        manualMode={schedule.manualMode}
        controls={schedule.controls}
        saved={schedule.saved}
        onChangeControl={schedule.changeControl}
        onEnableManualMode={schedule.enableManualMode}
        onResetSchedule={schedule.resetSchedule}
        onSaveManualSettings={schedule.saveManualSettings}
      />
      <ScheduleSidebar
        recommendationApplied={schedule.recommendationApplied}
        onToggleRecommendation={schedule.toggleRecommendation}
      />
    </div>
  )
}
